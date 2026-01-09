import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Package, 
  FolderOpen, 
  Users, 
  ShoppingCart, 
  Settings, 
  Plus,
  Edit,
  Trash2,
  Search,
  ArrowLeft,
  BarChart3,
  TrendingUp,
  DollarSign,
  Eye,
  Download,
  Filter,
  MoreVertical,
  Mail,
  Tag,
  ImageIcon,
  Truck,
  RefreshCw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import ThemeToggle from '@/components/ThemeToggle';

type TabType = 'dashboard' | 'products' | 'collections' | 'orders' | 'customers' | 'marketing' | 'settings';

const mockProducts = [
  { id: 1, name: 'Wool Blend Overcoat', price: 890, stock: 24, category: 'Outerwear', status: 'Active', image: true },
  { id: 2, name: 'Cashmere Sweater', price: 450, stock: 18, category: 'Knitwear', status: 'Active', image: true },
  { id: 3, name: 'Linen Trousers', price: 280, stock: 32, category: 'Bottoms', status: 'Active', image: true },
  { id: 4, name: 'Silk Blend Shirt', price: 320, stock: 15, category: 'Tops', status: 'Draft', image: false },
  { id: 5, name: 'Leather Belt', price: 120, stock: 45, category: 'Accessories', status: 'Active', image: true },
];

const mockCollections = [
  { id: 1, name: 'Winter Essentials', products: 12, status: 'Active', featured: true },
  { id: 2, name: 'Spring Collection', products: 8, status: 'Draft', featured: false },
  { id: 3, name: 'Timeless Classics', products: 24, status: 'Active', featured: true },
  { id: 4, name: 'Summer Vibes', products: 16, status: 'Scheduled', featured: false },
];

const mockOrders = [
  { id: '#1001', customer: 'John Doe', email: 'john@email.com', total: 1340, status: 'Shipped', date: '2024-01-15', items: 3 },
  { id: '#1002', customer: 'Jane Smith', email: 'jane@email.com', total: 890, status: 'Processing', date: '2024-01-14', items: 2 },
  { id: '#1003', customer: 'Mike Johnson', email: 'mike@email.com', total: 450, status: 'Delivered', date: '2024-01-13', items: 1 },
  { id: '#1004', customer: 'Sarah Wilson', email: 'sarah@email.com', total: 1680, status: 'Pending', date: '2024-01-12', items: 4 },
  { id: '#1005', customer: 'Tom Brown', email: 'tom@email.com', total: 320, status: 'Cancelled', date: '2024-01-11', items: 1 },
];

const mockCustomers = [
  { id: 1, name: 'John Doe', email: 'john@email.com', orders: 5, spent: 2450, joined: '2023-06-15' },
  { id: 2, name: 'Jane Smith', email: 'jane@email.com', orders: 3, spent: 1890, joined: '2023-08-22' },
  { id: 3, name: 'Mike Johnson', email: 'mike@email.com', orders: 8, spent: 4200, joined: '2023-02-10' },
  { id: 4, name: 'Sarah Wilson', email: 'sarah@email.com', orders: 2, spent: 980, joined: '2023-11-05' },
];

const Admin = () => {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const tabs = [
    { id: 'dashboard' as TabType, name: 'Dashboard', icon: BarChart3 },
    { id: 'products' as TabType, name: 'Products', icon: Package },
    { id: 'collections' as TabType, name: 'Collections', icon: FolderOpen },
    { id: 'orders' as TabType, name: 'Orders', icon: ShoppingCart },
    { id: 'customers' as TabType, name: 'Customers', icon: Users },
    { id: 'marketing' as TabType, name: 'Marketing', icon: Tag },
    { id: 'settings' as TabType, name: 'Settings', icon: Settings },
  ];

  const stats = [
    { label: 'Total Revenue', value: '$48,574', change: '+12.5%', icon: DollarSign, positive: true },
    { label: 'Orders', value: '156', change: '+8.2%', icon: ShoppingCart, positive: true },
    { label: 'Customers', value: '2,847', change: '+15.3%', icon: Users, positive: true },
    { label: 'Page Views', value: '45.2K', change: '-2.4%', icon: Eye, positive: false },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Header */}
      <header className="border-b border-border bg-background sticky top-0 z-50">
        <div className="flex items-center justify-between h-16 px-4 md:px-6">
          <div className="flex items-center gap-4 md:gap-6">
            <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm hidden sm:inline">Back to Store</span>
            </Link>
            <span className="text-lg md:text-xl font-semibold tracking-tight">Atelier Admin</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="hidden md:flex gap-2">
              <Eye className="w-4 h-4" />
              View Store
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 border-r border-border min-h-[calc(100vh-4rem)] p-4 hidden lg:block">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-foreground text-background'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.name}
              </button>
            ))}
          </nav>

          {/* Quick Actions */}
          <div className="mt-8 p-4 border border-border rounded-md space-y-3">
            <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Quick Actions</h4>
            <Button variant="outline" size="sm" className="w-full justify-start gap-2">
              <Plus className="w-4 h-4" />
              Add Product
            </Button>
            <Button variant="outline" size="sm" className="w-full justify-start gap-2">
              <Download className="w-4 h-4" />
              Export Data
            </Button>
          </div>
        </aside>

        {/* Mobile Tab Bar */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-background border-t border-border z-50">
          <div className="flex overflow-x-auto no-scrollbar">
            {tabs.slice(0, 5).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-[4.5rem] flex flex-col items-center gap-1 py-3 text-xs transition-colors ${
                  activeTab === tab.id ? 'text-foreground' : 'text-muted-foreground'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 pb-24 lg:pb-6 overflow-auto">
          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h1 className="text-2xl font-semibold">Dashboard</h1>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="gap-2">
                    <RefreshCw className="w-4 h-4" />
                    Refresh
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Download className="w-4 h-4" />
                    Export
                  </Button>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                  <div 
                    key={stat.label} 
                    className="p-6 border border-border rounded-md hover:border-foreground/20 transition-colors"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="p-2 bg-muted rounded-md">
                        <stat.icon className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                        stat.positive 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                          : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                      }`}>
                        {stat.change}
                      </span>
                    </div>
                    <div className="mt-4">
                      <p className="text-2xl font-semibold">{stat.value}</p>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Orders & Top Products */}
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Recent Orders */}
                <div className="border border-border rounded-md p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium">Recent Orders</h3>
                    <Button variant="ghost" size="sm">View All</Button>
                  </div>
                  <div className="space-y-3">
                    {mockOrders.slice(0, 4).map((order) => (
                      <div key={order.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                        <div>
                          <p className="font-medium text-sm">{order.id}</p>
                          <p className="text-xs text-muted-foreground">{order.customer}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-sm">${order.total}</p>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${
                            order.status === 'Delivered' 
                              ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                              : order.status === 'Shipped'
                              ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                              : order.status === 'Processing'
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400'
                              : 'bg-muted text-muted-foreground'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Top Products */}
                <div className="border border-border rounded-md p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium">Top Products</h3>
                    <Button variant="ghost" size="sm">View All</Button>
                  </div>
                  <div className="space-y-3">
                    {mockProducts.slice(0, 4).map((product, index) => (
                      <div key={product.id} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                        <span className="text-xs text-muted-foreground w-4">{index + 1}</span>
                        <div className="w-10 h-10 bg-muted rounded-sm flex items-center justify-center">
                          <ImageIcon className="w-4 h-4 text-muted-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{product.name}</p>
                          <p className="text-xs text-muted-foreground">{product.category}</p>
                        </div>
                        <p className="font-medium text-sm">${product.price}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Products Tab */}
          {activeTab === 'products' && (
            <div className="animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <h1 className="text-2xl font-semibold">Products</h1>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Download className="w-4 h-4" />
                    Export
                  </Button>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    Add Product
                  </Button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button variant="outline" size="sm" className="gap-2 w-fit">
                  <Filter className="w-4 h-4" />
                  Filters
                </Button>
              </div>

              <div className="border border-border rounded-md overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12">
                        <input type="checkbox" className="w-4 h-4" />
                      </TableHead>
                      <TableHead>Product</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Stock</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="w-16">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockProducts.map((product) => (
                      <TableRow key={product.id} className="hover:bg-muted/50 transition-colors">
                        <TableCell>
                          <input type="checkbox" className="w-4 h-4" />
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-muted rounded-sm flex items-center justify-center">
                              {product.image ? (
                                <ImageIcon className="w-4 h-4 text-muted-foreground" />
                              ) : (
                                <Plus className="w-4 h-4 text-muted-foreground" />
                              )}
                            </div>
                            <span className="font-medium">{product.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>{product.category}</TableCell>
                        <TableCell>${product.price}</TableCell>
                        <TableCell>
                          <span className={product.stock < 20 ? 'text-amber-600 dark:text-amber-400' : ''}>
                            {product.stock}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            product.status === 'Active'
                              ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                              : 'bg-muted text-muted-foreground'
                          }`}>
                            {product.status}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <button className="p-2 hover:bg-muted rounded-sm transition-colors">
                              <Edit className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                            </button>
                            <button className="p-2 hover:bg-muted rounded-sm transition-colors">
                              <MoreVertical className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                            </button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between mt-4 text-sm text-muted-foreground">
                <span>Showing 1-5 of 24 products</span>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" disabled>Previous</Button>
                  <Button variant="outline" size="sm">Next</Button>
                </div>
              </div>
            </div>
          )}

          {/* Collections Tab */}
          {activeTab === 'collections' && (
            <div className="animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <h1 className="text-2xl font-semibold">Collections</h1>
                <Button className="gap-2">
                  <Plus className="w-4 h-4" />
                  Create Collection
                </Button>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {mockCollections.map((collection) => (
                  <div 
                    key={collection.id} 
                    className="border border-border rounded-md overflow-hidden hover:border-foreground/20 transition-all duration-200 group"
                  >
                    <div className="aspect-video bg-muted relative overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <FolderOpen className="w-8 h-8 text-muted-foreground" />
                      </div>
                      {collection.featured && (
                        <span className="absolute top-2 left-2 text-xs px-2 py-1 bg-foreground text-background rounded-sm">
                          Featured
                        </span>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-medium mb-1">{collection.name}</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        {collection.products} products
                      </p>
                      <div className="flex items-center justify-between">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          collection.status === 'Active' 
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                            : collection.status === 'Scheduled'
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                            : 'bg-muted text-muted-foreground'
                        }`}>
                          {collection.status}
                        </span>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-1.5 hover:bg-muted rounded-sm transition-colors">
                            <Edit className="w-4 h-4 text-muted-foreground" />
                          </button>
                          <button className="p-1.5 hover:bg-muted rounded-sm transition-colors">
                            <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div className="animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <h1 className="text-2xl font-semibold">Orders</h1>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Filter className="w-4 h-4" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Download className="w-4 h-4" />
                    Export
                  </Button>
                </div>
              </div>

              {/* Order Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="p-4 border border-border rounded-md">
                  <p className="text-sm text-muted-foreground">Pending</p>
                  <p className="text-2xl font-semibold">12</p>
                </div>
                <div className="p-4 border border-border rounded-md">
                  <p className="text-sm text-muted-foreground">Processing</p>
                  <p className="text-2xl font-semibold">24</p>
                </div>
                <div className="p-4 border border-border rounded-md">
                  <p className="text-sm text-muted-foreground">Shipped</p>
                  <p className="text-2xl font-semibold">45</p>
                </div>
                <div className="p-4 border border-border rounded-md">
                  <p className="text-sm text-muted-foreground">Delivered</p>
                  <p className="text-2xl font-semibold">156</p>
                </div>
              </div>

              <div className="border border-border rounded-md overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order ID</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Items</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="w-16">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockOrders.map((order) => (
                      <TableRow key={order.id} className="hover:bg-muted/50 transition-colors">
                        <TableCell className="font-medium">{order.id}</TableCell>
                        <TableCell>
                          <div>
                            <p>{order.customer}</p>
                            <p className="text-xs text-muted-foreground">{order.email}</p>
                          </div>
                        </TableCell>
                        <TableCell>{order.date}</TableCell>
                        <TableCell>{order.items}</TableCell>
                        <TableCell>${order.total}</TableCell>
                        <TableCell>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            order.status === 'Delivered' 
                              ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                              : order.status === 'Shipped'
                              ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                              : order.status === 'Processing'
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400'
                              : order.status === 'Cancelled'
                              ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                              : 'bg-muted text-muted-foreground'
                          }`}>
                            {order.status}
                          </span>
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}

          {/* Customers Tab */}
          {activeTab === 'customers' && (
            <div className="animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <h1 className="text-2xl font-semibold">Customers</h1>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Mail className="w-4 h-4" />
                    Email All
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Download className="w-4 h-4" />
                    Export
                  </Button>
                </div>
              </div>

              <div className="relative max-w-sm mb-6">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search customers..." className="pl-10" />
              </div>

              <div className="border border-border rounded-md overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Orders</TableHead>
                      <TableHead>Total Spent</TableHead>
                      <TableHead>Joined</TableHead>
                      <TableHead className="w-16">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockCustomers.map((customer) => (
                      <TableRow key={customer.id} className="hover:bg-muted/50 transition-colors">
                        <TableCell className="font-medium">{customer.name}</TableCell>
                        <TableCell>{customer.email}</TableCell>
                        <TableCell>{customer.orders}</TableCell>
                        <TableCell>${customer.spent.toLocaleString()}</TableCell>
                        <TableCell>{customer.joined}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Mail className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}

          {/* Marketing Tab */}
          {activeTab === 'marketing' && (
            <div className="animate-fade-in">
              <h1 className="text-2xl font-semibold mb-6">Marketing</h1>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-6 border border-border rounded-md hover:border-foreground/20 transition-colors">
                  <Tag className="w-8 h-8 mb-4 text-muted-foreground" />
                  <h3 className="font-medium mb-1">Discount Codes</h3>
                  <p className="text-sm text-muted-foreground mb-4">Create and manage promotional codes</p>
                  <Button variant="outline" size="sm">Manage</Button>
                </div>
                <div className="p-6 border border-border rounded-md hover:border-foreground/20 transition-colors">
                  <Mail className="w-8 h-8 mb-4 text-muted-foreground" />
                  <h3 className="font-medium mb-1">Email Campaigns</h3>
                  <p className="text-sm text-muted-foreground mb-4">Send newsletters and promotions</p>
                  <Button variant="outline" size="sm">Create</Button>
                </div>
                <div className="p-6 border border-border rounded-md hover:border-foreground/20 transition-colors">
                  <TrendingUp className="w-8 h-8 mb-4 text-muted-foreground" />
                  <h3 className="font-medium mb-1">SEO Settings</h3>
                  <p className="text-sm text-muted-foreground mb-4">Optimize for search engines</p>
                  <Button variant="outline" size="sm">Configure</Button>
                </div>
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="animate-fade-in">
              <h1 className="text-2xl font-semibold mb-6">Settings</h1>
              
              <div className="max-w-2xl space-y-8">
                {/* General Settings */}
                <div className="space-y-4">
                  <h3 className="font-medium border-b border-border pb-2">General</h3>
                  <div className="grid gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Store Name</label>
                      <Input defaultValue="Atelier" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Contact Email</label>
                      <Input defaultValue="hello@atelier.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Currency</label>
                      <Input defaultValue="USD" />
                    </div>
                  </div>
                </div>

                {/* Shipping Settings */}
                <div className="space-y-4">
                  <h3 className="font-medium border-b border-border pb-2 flex items-center gap-2">
                    <Truck className="w-4 h-4" />
                    Shipping
                  </h3>
                  <div className="grid gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Free Shipping Threshold</label>
                      <Input defaultValue="$150" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Standard Shipping Rate</label>
                      <Input defaultValue="$9.99" />
                    </div>
                  </div>
                </div>

                <Button>Save Changes</Button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Admin;
