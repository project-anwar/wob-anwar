import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Upload, X, Calendar, DollarSign } from 'lucide-react'

const AddProduct = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    condition: '',
    startingBid: '',
    auctionDuration: '',
    images: []
  })

  const categories = [
    'سيارات',
    'إلكترونيات',
    'أثاث',
    'ملابس',
    'كتب',
    'رياضة',
    'أخرى'
  ]

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files)
    // In a real app, you would upload these to a server
    const imageUrls = files.map(file => URL.createObjectURL(file))
    setFormData({
      ...formData,
      images: [...formData.images, ...imageUrls]
    })
  }

  const removeImage = (index) => {
    const newImages = formData.images.filter((_, i) => i !== index)
    setFormData({
      ...formData,
      images: newImages
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    console.log('Product data:', formData)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">إضافة منتج جديد</CardTitle>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Product Title */}
              <div className="space-y-2">
                <Label htmlFor="title">عنوان المنتج *</Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="أدخل عنوان المنتج"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* Product Description */}
              <div className="space-y-2">
                <Label htmlFor="description">وصف المنتج *</Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="اكتب وصفاً مفصلاً للمنتج"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  required
                />
              </div>

              {/* Category */}
              <div className="space-y-2">
                <Label>التصنيف *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({...formData, category: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="اختر التصنيف" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Product Condition */}
              <div className="space-y-3">
                <Label>حالة المنتج *</Label>
                <RadioGroup
                  value={formData.condition}
                  onValueChange={(value) => setFormData({...formData, condition: value})}
                  className="flex space-x-reverse space-x-6"
                >
                  <div className="flex items-center space-x-reverse space-x-2">
                    <RadioGroupItem value="جديد" id="new" />
                    <Label htmlFor="new">جديد</Label>
                  </div>
                  <div className="flex items-center space-x-reverse space-x-2">
                    <RadioGroupItem value="مستعمل" id="used" />
                    <Label htmlFor="used">مستعمل</Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Starting Bid */}
              <div className="space-y-2">
                <Label htmlFor="startingBid">سعر البداية (ريال) *</Label>
                <div className="relative">
                  <Input
                    id="startingBid"
                    name="startingBid"
                    type="number"
                    placeholder="0"
                    value={formData.startingBid}
                    onChange={handleInputChange}
                    className="pl-10"
                    required
                  />
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                </div>
              </div>

              {/* Auction Duration */}
              <div className="space-y-2">
                <Label>مدة المزاد *</Label>
                <Select
                  value={formData.auctionDuration}
                  onValueChange={(value) => setFormData({...formData, auctionDuration: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="اختر مدة المزاد" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">يوم واحد</SelectItem>
                    <SelectItem value="3">3 أيام</SelectItem>
                    <SelectItem value="7">أسبوع</SelectItem>
                    <SelectItem value="14">أسبوعين</SelectItem>
                    <SelectItem value="30">شهر</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Image Upload */}
              <div className="space-y-4">
                <Label>صور المنتج *</Label>
                
                {/* Upload Button */}
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />
                  <label
                    htmlFor="image-upload"
                    className="cursor-pointer flex flex-col items-center space-y-2"
                  >
                    <Upload className="h-8 w-8 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      اضغط لرفع الصور أو اسحبها هنا
                    </span>
                    <span className="text-xs text-muted-foreground">
                      يمكنك رفع حتى 5 صور (JPG, PNG)
                    </span>
                  </label>
                </div>

                {/* Image Preview */}
                {formData.images.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {formData.images.map((image, index) => (
                      <div key={index} className="relative">
                        <img
                          src={image}
                          alt={`Preview ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <div className="flex space-x-reverse space-x-4">
                <Button type="submit" className="flex-1">
                  نشر المنتج
                </Button>
                <Button type="button" variant="outline" className="flex-1">
                  حفظ كمسودة
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default AddProduct

