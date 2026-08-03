'use client';

import { Search, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { id: 1, name: 'হোম', link: '/' },
  { id: 2, name: 'ক্যাটাগরি', link: '/category' },
  { id: 3, name: 'রিপোর্টার', link: '/reporters' },
  { id: 4, name: 'গ্যালারি', link: '/gallery' },
  { id: 5, name: 'যোগাযোগ', link: '/contact' },
  { id: 6, name: 'আমাদের সম্পর্কে', link: '/about' },
];

const mobileLinks = [
  ...navItems,
  { id: 7, name: 'গোপনীয়তা', link: '/privacy' },
  { id: 8, name: 'শর্তাবলী', link: '/terms' },
  { id: 9, name: 'বিজ্ঞাপন', link: '/ads' },
];

const Header = () => {
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const pathname = usePathname();

  const checkIsActive = (link: string) => {
    if (link === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(link);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F5F5F7] border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-baseline gap-2 shrink-0">
          <h1 className="text-2xl font-black text-[#0B1E36] tracking-tight">
            সম্পর্ক.
          </h1>
          <span className="text-xs sm:text-sm font-normal text-gray-500 hidden sm:inline-block">
            সংবাদ ও ব্লগ
          </span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-1 sm:gap-2">
          {navItems.map(item => {
            const isActive = checkIsActive(item.link);
            return (
              <li key={item.id} className="relative">
                <Link
                  href={item.link}
                  className={`px-3.5 py-2 text-sm md:text-base font-medium transition-colors block rounded-md ${
                    isActive
                      ? 'text-[#0B1E36] font-bold'
                      : 'text-gray-600 hover:text-black'
                  }`}
                >
                  {item.name}

                  {/* Active Background Capsule */}
                  {isActive && (
                    <motion.div
                      layoutId="activeBg"
                      className="absolute inset-0 bg-gray-200/80 rounded-md -z-10"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}

                  {/* Active Bottom Border Line */}
                  {isActive && (
                    <motion.div
                      layoutId="activeBorder"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0B1E36] rounded-full"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Search & Mobile Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Search"
            className="p-2 text-gray-700 hover:text-black hover:bg-gray-200/50 rounded-full transition-colors cursor-pointer"
          >
            {searchOpen ? (
              <X className="size-5" />
            ) : (
              <Search className="size-5" />
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="p-2 text-gray-700 hover:text-black hover:bg-gray-200/50 rounded-lg md:hidden transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="size-6" />
            ) : (
              <Menu className="size-6" />
            )}
          </button>
        </div>
      </div>

      {/* Search Input Bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-gray-200 bg-white shadow-md"
          >
            <div className="max-w-3xl mx-auto px-4 py-3">
              <div className="relative flex items-center">
                <Search className="absolute left-3.5 size-4 text-gray-400 pointer-events-none" />
                <input
                  type="text"
                  placeholder="খুঁজুন..."
                  autoFocus
                  className="w-full pl-10 pr-4 py-2 text-sm bg-gray-100 border border-transparent rounded-full focus:outline-none focus:border-gray-400 focus:bg-white transition-all text-gray-900 placeholder:text-gray-400"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 z-50 md:hidden backdrop-blur-sm"
            />

            {/* Mobile Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed top-0 right-0 bottom-0 w-72 bg-white text-gray-900 z-50 shadow-2xl p-6 flex flex-col justify-between md:hidden border-l border-gray-200"
            >
              <div>
                {/* Drawer Header */}
                <div className="flex items-center justify-between pb-4 border-b border-gray-200 mb-4">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xl font-bold text-[#0B1E36]">
                      সম্পর্ক.
                    </span>
                    <span className="text-xs text-gray-500">সংবাদ ও ব্লগ</span>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1.5 rounded-full cursor-pointer text-gray-500 hover:bg-gray-100 hover:text-black transition-colors"
                  >
                    <X className="size-5" />
                  </button>
                </div>

                {/* Mobile Menu Links */}
                <nav className="space-y-1">
                  {mobileLinks.map(item => {
                    const isActive = checkIsActive(item.link);
                    return (
                      <Link
                        key={item.id}
                        href={item.link}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block px-4 py-2.5 rounded-lg text-base transition-all ${
                          isActive
                            ? 'bg-[#0B1E36] text-white font-semibold shadow-sm'
                            : 'text-gray-700 hover:bg-gray-100 hover:text-black font-normal'
                        }`}
                      >
                        {item.name}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              {/* Drawer Footer */}
              <div className="pt-4 border-t border-gray-200 text-xm font-semibold text-gray-500 text-center">
                © {new Date().getFullYear()} সম্পর্ক. সর্বস্বত্ব সংরক্ষিত।
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
