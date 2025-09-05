from flask_socketio import SocketIO, emit, join_room, leave_room
from src.models.user import db
from src.models.product import Product, Bid
from datetime import datetime

socketio = SocketIO(cors_allowed_origins="*")

# Store active connections
active_connections = {}

@socketio.on('connect')
def handle_connect():
    print(f'Client connected: {request.sid}')
    emit('connected', {'message': 'Connected to auction server'})

@socketio.on('disconnect')
def handle_disconnect():
    print(f'Client disconnected: {request.sid}')
    # Remove from active connections
    if request.sid in active_connections:
        del active_connections[request.sid]

@socketio.on('join_auction')
def handle_join_auction(data):
    """Join a specific auction room"""
    try:
        product_id = data.get('product_id')
        user_id = data.get('user_id')
        
        if not product_id:
            emit('error', {'message': 'Product ID is required'})
            return
        
        room = f'auction_{product_id}'
        join_room(room)
        
        # Store connection info
        active_connections[request.sid] = {
            'user_id': user_id,
            'product_id': product_id,
            'room': room
        }
        
        # Get current auction status
        product = Product.query.get(product_id)
        if product:
            auction_data = {
                'product_id': product_id,
                'current_bid': product.current_bid or product.starting_bid,
                'auction_end_time': product.auction_end_time.isoformat(),
                'status': product.status
            }
            emit('auction_status', auction_data, room=room)
        
        emit('joined_auction', {'product_id': product_id, 'room': room})
        
    except Exception as e:
        emit('error', {'message': str(e)})

@socketio.on('leave_auction')
def handle_leave_auction(data):
    """Leave a specific auction room"""
    try:
        product_id = data.get('product_id')
        room = f'auction_{product_id}'
        leave_room(room)
        
        if request.sid in active_connections:
            del active_connections[request.sid]
        
        emit('left_auction', {'product_id': product_id})
        
    except Exception as e:
        emit('error', {'message': str(e)})

@socketio.on('place_bid')
def handle_place_bid(data):
    """Handle real-time bid placement"""
    try:
        product_id = data.get('product_id')
        user_id = data.get('user_id')
        bid_amount = data.get('bid_amount')
        
        if not all([product_id, user_id, bid_amount]):
            emit('error', {'message': 'Missing required fields'})
            return
        
        # Validate bid
        product = Product.query.get(product_id)
        if not product:
            emit('error', {'message': 'Product not found'})
            return
        
        if product.status != 'نشط':
            emit('error', {'message': 'Auction is not active'})
            return
        
        if datetime.utcnow() > product.auction_end_time:
            emit('error', {'message': 'Auction has ended'})
            return
        
        current_highest = product.current_bid or product.starting_bid
        if bid_amount <= current_highest:
            emit('error', {'message': 'Bid must be higher than current bid'})
            return
        
        # Create bid record
        bid = Bid(
            product_id=product_id,
            user_id=user_id,
            bid_amount=bid_amount
        )
        
        # Update product current bid
        product.current_bid = bid_amount
        
        db.session.add(bid)
        db.session.commit()
        
        # Broadcast to all users in the auction room
        room = f'auction_{product_id}'
        bid_data = {
            'product_id': product_id,
            'bid_amount': bid_amount,
            'user_id': user_id,
            'bid_time': bid.bid_time.isoformat(),
            'current_bid': bid_amount
        }
        
        emit('new_bid', bid_data, room=room)
        emit('bid_success', {'message': 'Bid placed successfully'})
        
    except Exception as e:
        db.session.rollback()
        emit('error', {'message': str(e)})

@socketio.on('get_auction_status')
def handle_get_auction_status(data):
    """Get current auction status"""
    try:
        product_id = data.get('product_id')
        
        product = Product.query.get(product_id)
        if not product:
            emit('error', {'message': 'Product not found'})
            return
        
        # Get recent bids
        recent_bids = Bid.query.filter_by(product_id=product_id)\
            .order_by(Bid.bid_time.desc()).limit(5).all()
        
        auction_data = {
            'product_id': product_id,
            'current_bid': product.current_bid or product.starting_bid,
            'auction_end_time': product.auction_end_time.isoformat(),
            'status': product.status,
            'recent_bids': [bid.to_dict() for bid in recent_bids]
        }
        
        emit('auction_status', auction_data)
        
    except Exception as e:
        emit('error', {'message': str(e)})

def broadcast_auction_end(product_id):
    """Broadcast auction end to all connected clients"""
    room = f'auction_{product_id}'
    socketio.emit('auction_ended', {'product_id': product_id}, room=room)

def broadcast_time_update(product_id, time_remaining):
    """Broadcast time remaining updates"""
    room = f'auction_{product_id}'
    socketio.emit('time_update', {
        'product_id': product_id,
        'time_remaining': time_remaining
    }, room=room)

