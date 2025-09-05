import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Clock, Eye, Heart, Share2, User, Star } from 'lucide-react'

const ProductDetail = () => {
  const { id } = useParams()
  const [bidAmount, setBidAmount] = useState('')
  const [timeLeft, setTimeLeft] = useState('2:45:30')
  
  // Mock product data
  const product = {
    id: 1,
    title: 'سيارة BMW X5 موديل 2020',
    description: 'سيارة BMW X5 في حالة ممتازة، تم الاعتناء بها جيداً. السيارة لم تتعرض لأي حوادث وجميع الصيانات منتظمة.',
    currentBid: 85000,
    startingBid: 75000,
    images: [
      '/api/placeholder/600/400',
      '/api/placeholder/600/400',
      '/api/placeholder/600/400'
    ],
    category: 'سيارات',
    condition: 'مستعمل',
    seller: {
      name: 'أحمد محمد',
      rating: 4.8,
      totalSales: 23
    },
    specifications: {
      'سنة الصنع': '2020',
      'الكيلومترات': '45,000 كم',
      'نوع الوقود': 'بنزين',
      'ناقل الحركة': 'أوتوماتيك',
      'اللون': 'أسود'
    },
    bids: [
      { user: 'محمد علي', amount: 85000, time: '10:30 ص' },
      { user: 'سارة أحمد', amount: 82000, time: '10:15 ص' },
      { user: 'خالد محمد', amount: 80000, time: '09:45 ص' }
    ],
    views: 156,
    watchers: 23
  }

  const handleBidSubmit = (e) => {
    e.preventDefault()
    // Handle bid submission
    console.log('New bid:', bidAmount)
    setBidAmount('')
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Product Images */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            <div className="relative">
              <img
                src={product.images[0]}
                alt={product.title}
                className="w-full h-96 object-cover rounded-lg"
              />
              <div className="absolute top-4 right-4 flex space-x-reverse space-x-2">
                <Badge className="live-badge">مباشر</Badge>
                <div className="bg-black/50 text-white px-2 py-1 rounded text-sm flex items-center">
                  <Eye className="h-3 w-3 ml-1" />
                  {product.views}
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-2">
              {product.images.slice(1).map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${product.title} ${index + 2}`}
                  className="w-full h-24 object-cover rounded cursor-pointer hover:opacity-80"
                />
              ))}
            </div>
          </div>

          {/* Product Info */}
          <Card className="mt-6">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-2xl mb-2">{product.title}</CardTitle>
                  <div className="flex items-center space-x-reverse space-x-4">
                    <Badge variant="secondary">{product.category}</Badge>
                    <Badge variant={product.condition === 'جديد' ? 'default' : 'outline'}>
                      {product.condition}
                    </Badge>
                  </div>
                </div>
                <div className="flex space-x-reverse space-x-2">
                  <Button variant="outline" size="sm">
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <p className="text-muted-foreground mb-6">{product.description}</p>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">المواصفات</h4>
                  <div className="space-y-2">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between">
                        <span className="text-muted-foreground">{key}:</span>
                        <span>{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">معلومات البائع</h4>
                  <div className="flex items-center space-x-reverse space-x-3 mb-2">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                      <User className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="font-medium">{product.seller.name}</p>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-muted-foreground mr-1">
                          {product.seller.rating} ({product.seller.totalSales} مبيعات)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bidding Section */}
        <div className="space-y-6">
          {/* Current Bid */}
          <Card>
            <CardHeader>
              <CardTitle>المزايدة الحالية</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-4">
                <p className="text-3xl font-bold text-secondary">
                  {product.currentBid.toLocaleString()} ريال
                </p>
                <p className="text-sm text-muted-foreground">
                  السعر الأساسي: {product.startingBid.toLocaleString()} ريال
                </p>
              </div>
              
              <div className="countdown-timer text-center mb-4">
                <Clock className="h-4 w-4 inline ml-1" />
                {timeLeft}
              </div>
              
              <form onSubmit={handleBidSubmit} className="space-y-4">
                <div>
                  <Input
                    type="number"
                    placeholder="أدخل مبلغ المزايدة"
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    min={product.currentBid + 1000}
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    الحد الأدنى: {(product.currentBid + 1000).toLocaleString()} ريال
                  </p>
                </div>
                <Button type="submit" className="w-full bid-button">
                  زايد الآن
                </Button>
              </form>
              
              <div className="mt-4 text-center text-sm text-muted-foreground">
                <p>{product.watchers} شخص يتابع هذا المزاد</p>
              </div>
            </CardContent>
          </Card>

          {/* Bid History */}
          <Card>
            <CardHeader>
              <CardTitle>تاريخ المزايدات</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {product.bids.map((bid, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium">{bid.user}</p>
                        <p className="text-sm text-muted-foreground">{bid.time}</p>
                      </div>
                      <p className="font-bold text-secondary">
                        {bid.amount.toLocaleString()} ريال
                      </p>
                    </div>
                    {index < product.bids.length - 1 && <Separator className="mt-3" />}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail

