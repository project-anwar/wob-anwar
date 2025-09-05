import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, User, ShoppingCart, Plus } from 'lucide-react'

const Header = () => {
  return (
    <header className="bg-primary text-primary-foreground shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-secondary">
            حراج أكشن
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-reverse space-x-6">
            <Link to="/" className="hover:text-secondary transition-colors">
              الرئيسية
            </Link>
            <Link to="/categories" className="hover:text-secondary transition-colors">
              التصنيفات
            </Link>
            <Link to="/auctions" className="hover:text-secondary transition-colors">
              المزادات المباشرة
            </Link>
            <Link to="/about" className="hover:text-secondary transition-colors">
              من نحن
            </Link>
          </nav>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-8">
            <div className="relative">
              <Input
                type="text"
                placeholder="ابحث عن المنتجات..."
                className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/70"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/70" />
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-reverse space-x-4">
            <Button
              variant="outline"
              size="sm"
              className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
              asChild
            >
              <Link to="/add-product">
                <Plus className="h-4 w-4 ml-2" />
                إضافة منتج
              </Link>
            </Button>
            
            <Button variant="ghost" size="sm" className="hover:bg-white/10">
              <ShoppingCart className="h-5 w-5" />
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              className="border-white/30 hover:bg-white/10"
              asChild
            >
              <Link to="/login">
                <User className="h-4 w-4 ml-2" />
                تسجيل الدخول
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

