import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { User, Star, Calendar, Eye, Clock, CheckCircle } from 'lucide-react'

const ProfilePage = () => {
  const [user] = useState({
    name: 'أحمد محمد العلي',
    email: 'ahmed@example.com',
    joinDate: '15 مايو 2023',
    rating: 4.8,
    totalAuctions: 120,
    itemsSold: 85,
    isVerified: true,
    avatar: '/api/placeholder/100/100'
  })

  const [myAuctions] = useState([
    {
      id: 1,
      title: 'سيارة BMW X5 موديل 2020',
      currentBid: 85000,
      timeLeft: '2:45:30',
      status: 'نشط',
      views: 156
    },
    {
      id: 2,
      title: 'آيفون 14 برو ماكس',
      currentBid: 3200,
      timeLeft: 'انتهى',
      status: 'مباع',
      views: 89
    }
  ])

  const [myProducts] = useState([
    {
      id: 1,
      title: 'لابتوب Dell XPS 13',
      price: 4500,
      status: 'متاح',
      dateAdded: '20 أغسطس 2024'
    },
    {
      id: 2,
      title: 'ساعة Apple Watch Series 8',
      price: 1800,
      status: 'قيد المزاد',
      dateAdded: '18 أغسطس 2024'
    }
  ])

  const [reviews] = useState([
    {
      id: 1,
      reviewer: 'محمد علي',
      rating: 5,
      comment: 'بائع ممتاز وصادق في التعامل',
      date: '10 أغسطس 2024'
    },
    {
      id: 2,
      reviewer: 'فاطمة أحمد',
      rating: 4,
      comment: 'المنتج كما هو موصوف تماماً',
      date: '5 أغسطس 2024'
    }
  ])

  const getStatusColor = (status) => {
    switch (status) {
      case 'نشط':
        return 'bg-green-500'
      case 'مباع':
        return 'bg-blue-500'
      case 'متاح':
        return 'bg-green-500'
      case 'قيد المزاد':
        return 'bg-orange-500'
      default:
        return 'bg-gray-500'
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Profile Header */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex items-center space-x-reverse space-x-6">
            <Avatar className="w-24 h-24">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback>
                <User className="h-12 w-12" />
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <div className="flex items-center space-x-reverse space-x-3 mb-2">
                <h1 className="text-2xl font-bold">{user.name}</h1>
                {user.isVerified && (
                  <CheckCircle className="h-6 w-6 text-green-500" />
                )}
              </div>
              <p className="text-muted-foreground mb-2">{user.email}</p>
              <div className="flex items-center space-x-reverse space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 ml-1" />
                  انضم في {user.joinDate}
                </div>
                <div className="flex items-center">
                  <Star className="h-4 w-4 ml-1 text-yellow-400 fill-current" />
                  {user.rating}/5.0
                </div>
              </div>
            </div>
            
            <div className="text-left">
              <Button variant="outline">
                تعديل الملف الشخصي
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6 text-center">
            <h3 className="text-3xl font-bold text-primary">{user.totalAuctions}</h3>
            <p className="text-muted-foreground">إجمالي المزادات</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6 text-center">
            <h3 className="text-3xl font-bold text-primary">{user.itemsSold}</h3>
            <p className="text-muted-foreground">العناصر المباعة</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6 text-center">
            <h3 className="text-3xl font-bold text-primary">{user.rating}/5.0</h3>
            <p className="text-muted-foreground">التقييم</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs Section */}
      <Tabs defaultValue="auctions" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="auctions">مزاداتي</TabsTrigger>
          <TabsTrigger value="products">منتجاتي</TabsTrigger>
          <TabsTrigger value="reviews">التقييمات</TabsTrigger>
        </TabsList>

        <TabsContent value="auctions">
          <Card>
            <CardHeader>
              <CardTitle>مزاداتي</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {myAuctions.map((auction) => (
                  <div key={auction.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">{auction.title}</h3>
                      <div className="flex items-center space-x-reverse space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <Eye className="h-4 w-4 ml-1" />
                          {auction.views} مشاهدة
                        </div>
                        {auction.status === 'نشط' && (
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 ml-1" />
                            {auction.timeLeft}
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="text-left">
                      <p className="text-lg font-bold text-secondary mb-1">
                        {auction.currentBid.toLocaleString()} ريال
                      </p>
                      <Badge className={getStatusColor(auction.status)}>
                        {auction.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="products">
          <Card>
            <CardHeader>
              <CardTitle>منتجاتي</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {myProducts.map((product) => (
                  <div key={product.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">{product.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        أضيف في {product.dateAdded}
                      </p>
                    </div>
                    
                    <div className="text-left">
                      <p className="text-lg font-bold text-secondary mb-1">
                        {product.price.toLocaleString()} ريال
                      </p>
                      <Badge className={getStatusColor(product.status)}>
                        {product.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reviews">
          <Card>
            <CardHeader>
              <CardTitle>التقييمات</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {reviews.map((review) => (
                  <div key={review.id} className="border-b pb-4 last:border-b-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-reverse space-x-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback>
                            {review.reviewer.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{review.reviewer}</span>
                      </div>
                      
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground mb-2">{review.comment}</p>
                    <p className="text-xs text-muted-foreground">{review.date}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default ProfilePage

