// components/Layout/Navbar.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTheme } from '../ThemeProvider';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, toggleLanguage } = useTheme();

  const navItems = [
    { href: '/', label: { en: 'Home', hi: 'होम' } },
    { href: '/about', label: { en: 'About Us', hi: 'हमारे बारे में' } },
    { href: '/projects', label: { en: 'Our Work', hi: 'हमारा कार्य' } },
    { href: '/donate', label: { en: 'Donate', hi: 'दान करें' } },
    { href: '/volunteer', label: { en: 'Volunteer', hi: 'स्वयंसेवक' } },
    { href: '/gallery', label: { en: 'Gallery', hi: 'गैलरी' } },
    { href: '/blog', label: { en: 'News', hi: 'समाचार' } },
    { href: '/contact', label: { en: 'Contact', hi: 'संपर्क करें' } },
  ];

  return (
    <nav className="fixed top-0 w-full bg-white shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xl font-bold">NSF</span>
              </div>
              <div className="ml-3">
                <h1 className="text-2xl font-bold text-gray-800">
                  New Seva Foundation
                </h1>
                <p className="text-sm text-green-600">
                  {language === 'en' ? 'Serving Humanity' : 'मानवता की सेवा'}
                </p>
              </div>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-700 hover:text-green-600 font-medium transition-colors"
              >
                {item.label[language]}
              </Link>
            ))}
            
            <button
              onClick={toggleLanguage}
              className="px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
            >
              {language === 'en' ? 'हिंदी' : 'English'}
            </button>
            
            <Link
              href="/donate"
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
            >
              {language === 'en' ? 'Donate Now' : 'अभी दान करें'}
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-3 py-2 text-gray-700 hover:text-green-600"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label[language]}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;