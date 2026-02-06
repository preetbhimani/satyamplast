import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Package, 
  MessageSquare, 
  Plus,
  ChevronDown,
  ChevronRight,
  LogOut
} from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import Logo from '../ui/Logo'

const AdminSidebar = () => {
  const location = useLocation()
  const { logout } = useAuth()
  const [expandedItems, setExpandedItems] = useState(['Products'])

  const navigation = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard, color: 'from-primary-500 to-primary-600' },
    { 
      name: 'Products', 
      href: '/admin/products', 
      icon: Package,
      color: 'from-primary-600 to-primary-700',
      subItems: [
        { name: 'All Products', href: '/admin/products', icon: Package },
        { name: 'Add Product', href: '/admin/products/new', icon: Plus }
      ]
    },
    { name: 'Enquiries', href: '/admin/enquiries', icon: MessageSquare, color: 'from-primary-500 to-primary-700' },
  ]

  const isActive = (path) => {
    if (path === '/admin') {
      return location.pathname === '/admin'
    }
    if (path === '/admin/products') {
      return location.pathname === '/admin/products' && !location.pathname.includes('/new')
    }
    return location.pathname === path
  }

  return (
    <div className="w-72 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white flex flex-col shadow-2xl border-r border-gray-700/50">
      {/* Logo Section */}
      <div className="p-6 bg-gradient-to-r from-gray-800/50 to-gray-700/50 backdrop-blur-sm border-b border-gray-600/30">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-lg">
            <Package className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Satyam Plast
            </h2>
            <p className="text-xs text-gray-400 font-medium">Admin Dashboard</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon
          const isExpanded = expandedItems.includes(item.name)
          const hasSubItems = item.subItems && item.subItems.length > 0
          const itemActive = isActive(item.href)
          
          return (
            <div key={item.name} className="space-y-1">
              <div className="flex items-center group">
                <Link
                  to={item.href}
                  className={`flex items-center flex-1 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-300 transform hover:scale-[1.02] ${
                    itemActive
                      ? `bg-gradient-to-r ${item.color} text-white shadow-xl shadow-primary-500/25`
                      : 'text-gray-300 hover:bg-gradient-to-r hover:from-gray-700/50 hover:to-gray-600/50 hover:text-white hover:shadow-lg'
                  }`}
                >
                  <div className={`p-2 rounded-xl mr-3 transition-all duration-300 ${
                    itemActive 
                      ? 'bg-white/20 shadow-lg' 
                      : 'bg-gray-700/50 group-hover:bg-gray-600/50'
                  }`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="tracking-wide">{item.name}</span>
                  {itemActive && (
                    <div className="ml-auto w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  )}
                </Link>
                {hasSubItems && (
                  <button
                    onClick={() => {
                      setExpandedItems(prev => 
                        isExpanded 
                          ? prev.filter(name => name !== item.name)
                          : [...prev, item.name]
                      )
                    }}
                    className="p-3 text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-xl transition-all duration-300 ml-2"
                  >
                    <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${
                      isExpanded ? 'rotate-180' : 'rotate-0'
                    }`} />
                  </button>
                )}
              </div>
              
              {hasSubItems && (
                <div className={`overflow-hidden transition-all duration-300 ${
                  isExpanded ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="ml-6 pl-4 border-l-2 border-gradient-to-b border-gray-600/30 space-y-1 pt-2">
                    {item.subItems.map((subItem) => {
                      const SubIcon = subItem.icon
                      const subActive = location.pathname === subItem.href
                      
                      return (
                        <Link
                          key={subItem.name}
                          to={subItem.href}
                          className={`flex items-center px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 group ${
                            subActive
                              ? 'bg-gradient-to-r from-primary-500/20 to-primary-600/20 text-primary-300 border border-primary-500/30'
                              : 'text-gray-400 hover:bg-gray-700/30 hover:text-white'
                          }`}
                        >
                          <div className={`p-1.5 rounded-lg mr-3 transition-all duration-300 ${
                            subActive 
                              ? 'bg-primary-500/20' 
                              : 'bg-gray-600/30 group-hover:bg-gray-500/30'
                          }`}>
                            <SubIcon className="h-4 w-4" />
                          </div>
                          <span>{subItem.name}</span>
                          {subActive && (
                            <div className="ml-auto w-1.5 h-1.5 bg-primary-400 rounded-full"></div>
                          )}
                        </Link>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </nav>

      {/* User Section & Logout */}
      <div className="p-4 bg-gradient-to-r from-gray-800/30 to-gray-700/30 border-t border-gray-600/30">
        <button
          onClick={logout}
          className="flex items-center w-full px-4 py-3 text-sm font-semibold text-gray-300 hover:bg-gradient-to-r hover:from-red-500/20 hover:to-red-600/20 hover:text-red-300 rounded-2xl transition-all duration-300 group border border-transparent hover:border-red-500/30"
        >
          <div className="p-2 rounded-xl mr-3 bg-gray-700/50 group-hover:bg-red-500/20 transition-all duration-300">
            <LogOut className="h-5 w-5" />
          </div>
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  )
}

export default AdminSidebar