import React, { useState } from 'react';
import { Bars3Icon, MagnifyingGlassIcon, ShoppingCartIcon } from '@heroicons/react/24/outline';
import logo from "../assets/logo.png"; // Fixed import

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and mobile menu button */}
          <div className="flex items-center md:hidden">
            <button 
              className="p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Bars3Icon className="h-6 w-6" />
            </button>
          </div>

          {/* Desktop navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-900 hover:text-gray-700 px-3 py-2 text-sm font-medium">
              WHAT MANUKA IS THE BEST
            </a>
            <a href="#" className="text-gray-900 hover:text-gray-700 px-3 py-2 text-sm font-medium">
              Shop
            </a>
            <a href="#" className="text-gray-900 hover:text-gray-700 px-3 py-2 text-sm font-medium">
              Explore
            </a>
          </nav>

          {/* Logo */}
          <div className="flex-1 md:flex-none text-center">
            <img src={logo} alt="Company Logo" className="h-8 w-auto mx-auto" />
          </div>

          {/* Desktop right navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-900 hover:text-gray-700 px-3 py-2 text-sm font-medium">
              About
            </a>
            <a href="#" className="text-gray-900 hover:text-gray-700 px-3 py-2 text-sm font-medium">
              Rewards
            </a>
            <a href="#" className="text-gray-900 hover:text-gray-700 px-3 py-2 text-sm font-medium">
              Contact
            </a>
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <button className="p-2">
              <MagnifyingGlassIcon className="h-5 w-5" />
            </button>
            <button className="p-2 relative">
              <ShoppingCartIcon className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#" className="block px-3 py-2 text-base font-medium text-gray-900">
                WHAT MANUKA IS THE BEST
              </a>
              <a href="#" className="block px-3 py-2 text-base font-medium text-gray-900">
                Shop
              </a>
              <a href="#" className="block px-3 py-2 text-base font-medium text-gray-900">
                Explore
              </a>
              <a href="#" className="block px-3 py-2 text-base font-medium text-gray-900">
                About
              </a>
              <a href="#" className="block px-3 py-2 text-base font-medium text-gray-900">
                Rewards
              </a>
              <a href="#" className="block px-3 py-2 text-base font-medium text-gray-900">
                Contact
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;