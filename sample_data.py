from src.models.user import db, User, Review
from src.models.product import Product, Category, ProductImage, Bid
from datetime import datetime, timedelta

def create_sample_data():
    """Create sample data for testing"""
    
    # Create sample users
    users_data = [
        {
            'username': 'أحمد_محمد',
            'email': 'ahmed@example.com',
            'password': 'password123',
            'bio': 'بائع موثوق في المملكة العربية السعودية'
        },
        {
            'username': 'فاطمة_علي',
            'email': 'fatima@example.com',
            'password': 'password123',
            'bio': 'أحب التسوق والمزادات الإلكترونية'
        },
        {
            'username': 'محمد_السعد',
            'email': 'mohammed@example.com',
            'password': 'password123',
            'bio': 'متخصص في بيع السيارات المستعملة'
        },
        {
            'username': 'سارة_أحمد',
            'email': 'sara@example.com',
            'password': 'password123',
            'bio': 'أبحث عن الصفقات الجيدة'
        }
    ]
    
    created_users = []
    for user_data in users_data:
        existing_user = User.query.filter_by(email=user_data['email']).first()
        if not existing_user:
            user = User(
                username=user_data['username'],
                email=user_data['email'],
                bio=user_data['bio'],
                is_verified=True,
                rating=4.5,
                total_sales=10
            )
            user.set_password(user_data['password'])
            db.session.add(user)
            created_users.append(user)
    
    db.session.commit()
    
    # Get categories
    categories = Category.query.all()
    car_category = Category.query.filter_by(name='سيارات').first()
    electronics_category = Category.query.filter_by(name='إلكترونيات').first()
    furniture_category = Category.query.filter_by(name='أثاث').first()
    
    # Create sample products
    products_data = [
        {
            'title': 'سيارة BMW X5 موديل 2020',
            'description': 'سيارة BMW X5 في حالة ممتازة، تم الاعتناء بها جيداً. السيارة لم تتعرض لأي حوادث وجميع الصيانات منتظمة. المواصفات: محرك 3.0 لتر، ناقل حركة أوتوماتيك، نظام دفع رباعي، مقاعد جلدية، نظام ملاحة، كاميرا خلفية.',
            'category_id': car_category.id if car_category else 1,
            'starting_bid': 75000,
            'current_bid': 85000,
            'condition': 'مستعمل',
            'auction_duration': 7,
            'images': ['/api/placeholder/600/400', '/api/placeholder/600/400']
        },
        {
            'title': 'آيفون 14 برو ماكس 256 جيجا',
            'description': 'آيفون 14 برو ماكس بحالة ممتازة، استخدام شخصي خفيف. الجهاز محمي بكفر وحماية شاشة منذ اليوم الأول. يأتي مع العلبة الأصلية والشاحن.',
            'category_id': electronics_category.id if electronics_category else 2,
            'starting_bid': 3000,
            'current_bid': 3200,
            'condition': 'مستعمل',
            'auction_duration': 3,
            'images': ['/api/placeholder/600/400']
        },
        {
            'title': 'طقم أثاث غرفة معيشة كامل',
            'description': 'طقم أثاث غرفة معيشة فاخر يتكون من كنبة كبيرة، كنبتين صغيرتين، طاولة وسط، وطاولتين جانبيتين. الأثاث في حالة ممتازة ونظيف جداً.',
            'category_id': furniture_category.id if furniture_category else 3,
            'starting_bid': 4000,
            'current_bid': 4500,
            'condition': 'مستعمل',
            'auction_duration': 5,
            'images': ['/api/placeholder/600/400', '/api/placeholder/600/400']
        },
        {
            'title': 'لابتوب Dell XPS 13 جديد',
            'description': 'لابتوب Dell XPS 13 جديد لم يستخدم، معالج Intel Core i7 الجيل الحادي عشر، ذاكرة عشوائية 16 جيجا، قرص صلب SSD 512 جيجا، شاشة 13.3 بوصة عالية الدقة.',
            'category_id': electronics_category.id if electronics_category else 2,
            'starting_bid': 4500,
            'current_bid': 4500,
            'condition': 'جديد',
            'auction_duration': 10,
            'images': ['/api/placeholder/600/400']
        }
    ]
    
    created_products = []
    for i, product_data in enumerate(products_data):
        user_index = i % len(created_users) if created_users else 0
        seller = created_users[user_index] if created_users else User.query.first()
        
        if seller:
            # Calculate auction end time
            auction_end_time = datetime.utcnow() + timedelta(days=product_data['auction_duration'])
            
            product = Product(
                title=product_data['title'],
                description=product_data['description'],
                category_id=product_data['category_id'],
                user_id=seller.id,
                starting_bid=product_data['starting_bid'],
                current_bid=product_data['current_bid'],
                auction_end_time=auction_end_time,
                condition=product_data['condition'],
                views=150 + i * 20
            )
            
            db.session.add(product)
            db.session.flush()  # Get product ID
            
            # Add images
            for image_url in product_data['images']:
                image = ProductImage(product_id=product.id, image_url=image_url)
                db.session.add(image)
            
            created_products.append(product)
    
    db.session.commit()
    
    # Create sample bids
    if created_products and created_users:
        for product in created_products[:2]:  # Add bids to first 2 products
            for j in range(3):
                bidder = created_users[j % len(created_users)]
                bid_amount = product.starting_bid + (j + 1) * 500
                
                if bid_amount <= product.current_bid:
                    bid = Bid(
                        product_id=product.id,
                        user_id=bidder.id,
                        bid_amount=bid_amount,
                        bid_time=datetime.utcnow() - timedelta(hours=j)
                    )
                    db.session.add(bid)
    
    # Create sample reviews
    if len(created_users) >= 2:
        for i in range(3):
            reviewer = created_users[i % len(created_users)]
            reviewed = created_users[(i + 1) % len(created_users)]
            
            review = Review(
                reviewer_user_id=reviewer.id,
                reviewed_user_id=reviewed.id,
                rating=4 + (i % 2),  # Rating 4 or 5
                comment=f'تعامل ممتاز وصادق، أنصح بالتعامل معه. المنتج كما هو موصوف تماماً.',
                created_at=datetime.utcnow() - timedelta(days=i + 1)
            )
            db.session.add(review)
    
    db.session.commit()
    
    print("Sample data created successfully!")
    print(f"Created {len(created_users)} users")
    print(f"Created {len(created_products)} products")
    print("Created sample bids and reviews")

if __name__ == '__main__':
    from src.main import app
    with app.app_context():
        create_sample_data()

