import { Menu, Search, Bell, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header = () => (
  <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm print:hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button className="lg:hidden p-2 -ml-2 hover:bg-gray-100 rounded-md">
          <Menu className="w-6 h-6 text-gray-500" />
        </button>
        <Link to="/" className="text-xl font-bold text-indigo-900">Ventura</Link>
      </div>
      <div className="flex items-center gap-2 sm:gap-4">
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors hidden sm:block">
          <Search className="w-5 h-5 text-gray-400" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
          <Bell className="w-5 h-5 text-gray-400" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <div className="w-9 h-9 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 border border-indigo-100 cursor-pointer">
          <User className="w-5 h-5" />
        </div>
      </div>
    </div>
  </div>
);

export default Header;