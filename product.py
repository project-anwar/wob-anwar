from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
from src.models.user import db

class Product(db.Model):
    __tablename__ = 'products'
    
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text, nullable=False)
    category_id = db.Column(db.Integer, db.ForeignKey('categories.id'), nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    starting_bid = db.Column(db.Float, nullable=False)
    current_bid = db.Column(db.Float, nullable=True)
    auction_end_time = db.Column(db.DateTime, nullable=False)
    condition = db.Column(db.String(20), nullable=False)  # 'جديد' or 'مستعمل'
    status = db.Column(db.String(20), default='نشط')  # 'نشط', 'منتهى', 'ملغى'
    views = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationships
    category = db.relationship('Category', backref='products')
    seller = db.relationship('User', backref='products')
    images = db.relationship('ProductImage', backref='product', cascade='all, delete-orphan')
    bids = db.relationship('Bid', backref='product', cascade='all, delete-orphan')
    
    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'category': self.category.name if self.category else None,
            'seller': self.seller.username if self.seller else None,
            'starting_bid': self.starting_bid,
            'current_bid': self.current_bid or self.starting_bid,
            'auction_end_time': self.auction_end_time.isoformat(),
            'condition': self.condition,
            'status': self.status,
            'views': self.views,
            'created_at': self.created_at.isoformat(),
            'images': [img.image_url for img in self.images]
        }

class Category(db.Model):
    __tablename__ = 'categories'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), unique=True, nullable=False)
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name
        }

class ProductImage(db.Model):
    __tablename__ = 'product_images'
    
    id = db.Column(db.Integer, primary_key=True)
    product_id = db.Column(db.Integer, db.ForeignKey('products.id'), nullable=False)
    image_url = db.Column(db.String(500), nullable=False)
    
    def to_dict(self):
        return {
            'id': self.id,
            'product_id': self.product_id,
            'image_url': self.image_url
        }

class Bid(db.Model):
    __tablename__ = 'bids'
    
    id = db.Column(db.Integer, primary_key=True)
    product_id = db.Column(db.Integer, db.ForeignKey('products.id'), nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    bid_amount = db.Column(db.Float, nullable=False)
    bid_time = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationships
    bidder = db.relationship('User', backref='bids')
    
    def to_dict(self):
        return {
            'id': self.id,
            'product_id': self.product_id,
            'user': self.bidder.username if self.bidder else None,
            'bid_amount': self.bid_amount,
            'bid_time': self.bid_time.isoformat()
        }

