import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Upload, 
  BookOpen, 
  Brain, 
  HelpCircle, 
  MessageSquare, 
  LayoutDashboard,
  Search,
  Globe,
  User,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';

const Navigation: React.FC = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Dashboard', route: '/dashboard', icon: LayoutDashboard },
    { label: 'Upload', route: '/upload', icon: Upload },
    { label: 'Study', route: '/study', icon: BookOpen },
    { label: 'Flashcards', route: '/flashcards', icon: Brain },
    { label: 'Quiz', route: '/quiz', icon: HelpCircle },
    { label: 'Tutor', route: '/tutor', icon: MessageSquare },
  ];

  const isActive = (route: string) => location.pathname === route;

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="flex justify-between items-center h-16 px-4">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-indigo-600 rounded-xl flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900">StudyGenie</span>
          </Link>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-xl text-gray-400 hover:text-gray-600 hover:bg-gray-50"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="py-4 border-t border-gray-100 bg-white">
            <div className="space-y-2 px-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.route}
                    to={item.route}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive(item.route)
                        ? 'bg-teal-50 text-teal-600'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
              <div className="flex items-center justify-around pt-4 mt-4 border-t border-gray-100">
                <button className="p-3 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-xl">
                  <Search className="w-5 h-5" />
                </button>
                <button className="p-3 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-xl">
                  <Globe className="w-5 h-5" />
                </button>
                <button className="p-3 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-xl">
                  <User className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0">
        <div className="flex flex-col flex-grow bg-white shadow-sm border-r border-gray-100">
          {/* Logo */}
          <div className="flex items-center h-16 px-6 border-b border-gray-100">
            <Link to="/dashboard" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-indigo-600 rounded-xl flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-gray-900">StudyGenie</span>
            </Link>
          </div>

          {/* Navigation */}
          <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
            <nav className="flex-1 px-4 space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.route}
                    to={item.route}
                    className={`group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${
                      isActive(item.route)
                        ? 'bg-teal-50 text-teal-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="mr-3 flex-shrink-0 h-5 w-5" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Bottom actions */}
            <div className="flex-shrink-0 px-4 space-y-2">
              <div className="border-t border-gray-100 pt-4">
                <button className="group flex items-center w-full px-4 py-3 text-sm font-medium text-gray-600 rounded-xl hover:text-gray-900 hover:bg-gray-50 transition-all duration-200">
                  <Search className="mr-3 flex-shrink-0 h-5 w-5" />
                  Search
                </button>
                <button className="group flex items-center w-full px-4 py-3 text-sm font-medium text-gray-600 rounded-xl hover:text-gray-900 hover:bg-gray-50 transition-all duration-200">
                  <Globe className="mr-3 flex-shrink-0 h-5 w-5" />
                  Language
                </button>
                <button className="group flex items-center w-full px-4 py-3 text-sm font-medium text-gray-600 rounded-xl hover:text-gray-900 hover:bg-gray-50 transition-all duration-200">
                  <User className="mr-3 flex-shrink-0 h-5 w-5" />
                  Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;