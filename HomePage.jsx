import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Clock, Car, Smartphone, Sofa, Eye } from 'lucide-react'

const HomePage = () => {
  const [featuredAuctions, setFeaturedAuctions] = useState([
    {
      id: 1,
      title: 'سيارة BMW X5 موديل 2020',
      currentBid: 85000,
      timeLeft: '2:45:30',
      image: '/api/placeholder/300/200',
      category: 'سيارات',
      condition: 'مستعمل',
      isLive: true,
      views: 156
    },
    {
      id: 2,
      title: 'آيفون 14 برو ماكس 256 جيجا',
      currentBid: 3200,
      timeLeft: '1:20:15',
      image: '/api/placeholder/300/200',
      category: 'إلكترونيات',
      condition: 'جديد',
      isLive: true,
      views: 89
    },
    {
      id: 3,
      title: 'طقم أثاث غرفة معيشة كامل',
      currentBid: 4500,
      timeLeft: '5:10:45',
      image: '/api/placeholder/300/200',
      category: 'أثاث',
      condition: 'مستعمل',
      isLive: false,
      views: 67
    }
  ])

  const categories = [
    { name: 'سيارات', icon: Car, count: 245, color: 'bg-blue-500' },
    { name: 'إلكترونيات', icon: Smartphone, count: 189, color: 'bg-green-500' },
    { name: 'أثاث', icon: Sofa, count: 156, color: 'bg-purple-500' }
  ]

  const formatTimeLeft = (timeString) => {
    return timeString
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-lg p-8 mb-12">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">مرحباً بك في حراج أكشن</h1>
          <p className="text-xl mb-6">أفضل منصة للمزادات الإلكترونية في المملكة العربية السعودية</p>
          <div className="flex justify-center space-x-reverse space-x-4">
            <Button size="lg" variant="secondary">
              تصفح المزادات
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              ابدأ البيع
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-8">التصنيفات الرئيسية</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className={`${category.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                  <p className="text-muted-foreground">{category.count} منتج</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Featured Auctions */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">المزادات المميزة</h2>
          <Button variant="outline" asChild>
            <Link to="/auctions">عرض الكل</Link>
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredAuctions.map((auction) => (
            <Card key={auction.id} className="auction-card overflow-hidden">
              <div className="relative">
                <img
                  src={auction.image}
                  alt={auction.title}
                  className="w-full h-48 object-cover"
                />
                {auction.isLive && (
                  <Badge className="live-badge absolute top-2 left-2">
                    مباشر
                  </Badge>
                )}
                <div className="absolute top-2 right-2 bg-black/50 text-white px-2 py-1 rounded text-sm flex items-center">
                  <Eye className="h-3 w-3 ml-1" />
                  {auction.views}
                </div>
              </div>
              
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg line-clamp-2">{auction.title}</CardTitle>
                  <Badge variant="secondary">{auction.category}</Badge>
                </div>
                <Badge variant={auction.condition === 'جديد' ? 'default' : 'outline'}>
                  {auction.condition}
                </Badge>
              </CardHeader>
              
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">المزايدة الحالية</p>
                    <p className="text-2xl font-bold text-secondary">
                      {auction.currentBid.toLocaleString()} ريال
                    </p>
                  </div>
                  <div className="text-left">
                    <p className="text-sm text-muted-foreground">الوقت المتبقي</p>
                    <div className="countdown-timer">
                      <Clock className="h-4 w-4 inline ml-1" />
                      {formatTimeLeft(auction.timeLeft)}
                    </div>
                  </div>
                </div>
              </CardContent>
              
              <CardFooter>
                <Button className="w-full bid-button" asChild>
                  <Link to={`/product/${auction.id}`}>
                    عرض التفاصيل والمزايدة
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-muted/30 rounded-lg p-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div>
            <h3 className="text-3xl font-bold text-primary">1,250+</h3>
            <p className="text-muted-foreground">مزاد نشط</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-primary">15,000+</h3>
            <p className="text-muted-foreground">مستخدم مسجل</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-primary">98%</h3>
            <p className="text-muted-foreground">معدل الرضا</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-primary">24/7</h3>
            <p className="text-muted-foreground">دعم فني</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage

