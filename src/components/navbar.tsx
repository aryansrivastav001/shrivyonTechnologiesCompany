"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent background scrolling when offcanvas is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left Side: Logo Image */}
          <div className="flex-shrink-0 flex items-center py-1">
            <Link href="/" className="flex items-center">
              <Image
                src="/images/logo.png"
                alt="Shrivyon Logo"
                width={240}
                height={90}
                className="h-18 w-auto object-contain max-h-19"
                priority
              />
            </Link>
          </div>

          {/* Right Side: Navigation Links & "Let's Talk" Button */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-center space-x-7">
              <Link
                href="/#about"
                className="text-sm font-bold text-gray-800 hover:text-[#133373] transition-colors"
              >
                About
              </Link>
              <Link
                href="/#services"
                className="text-sm font-bold text-gray-800 hover:text-[#133373] transition-colors"
              >
                Services
              </Link>
              <Link
                href="/#why-us"
                className="text-sm font-bold text-gray-800 hover:text-[#133373] transition-colors"
              >
                Why Us
              </Link>
              <Link
                href="/#process"
                className="text-sm font-bold text-gray-800 hover:text-[#133373] transition-colors"
              >
                Our Process
              </Link>
            </div>

            {/* "Let's Talk" Button */}
            <Link
              href="/#contact"
              style={{ backgroundColor: "#133373" }}
              className="text-sm font-bold text-white px-5 py-2.5 rounded-lg shadow-sm hover:opacity-95 transition-opacity"
            >
              Let&apos;s Talk
            </Link>
          </div>

          {/* Mobile / Offcanvas Animated Toggle Button */}
          <div className="flex md:hidden items-center z-50">
            <button
              onClick={toggleMenu}
              type="button"
              className="relative p-3 bg-white text-gray-800 transition-all duration-300 focus:outline-none"
              aria-controls="offcanvas-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Toggle main menu</span>
              <div className="w-6 h-6 flex flex-col justify-center items-center relative">
                <span
                  className={`block absolute h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${
                    isOpen ? "rotate-45" : "-translate-y-2"
                  }`}
                />
                <span
                  className={`block absolute h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${
                    isOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`block absolute h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${
                    isOpen ? "-rotate-45" : "translate-y-2"
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Offcanvas Drawer Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 transition-opacity md:hidden backdrop-blur-xs"
          onClick={toggleMenu}
        />
      )}

      {/* Offcanvas Drawer Panel */}
      <div
        id="offcanvas-menu"
        className={`fixed top-0 right-0 bottom-0 w-80 bg-white z-40 shadow-2xl transform transition-transform duration-300 ease-in-out md:hidden flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Offcanvas Header (White background with logo) */}
        <div className="flex items-center px-6 h-20 border-b border-gray-200 bg-white">
          <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center">
            <Image
              src="/images/logo.png"
              alt="Shrivyon Logo"
              width={160}
              height={60}
              className="h-12 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Offcanvas Lower Section (Dark Blue background with white links & footer) */}
        <div
          style={{ backgroundColor: "#133373" }}
          className="flex-1 flex flex-col justify-between overflow-y-auto"
        >
          {/* Body Links */}
          <div className="px-6 py-6 space-y-4">
            <Link
              href="/#about"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-lg font-bold text-white hover:bg-white/10 transition-colors"
            >
              About
            </Link>
            <Link
              href="/#services"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-lg font-bold text-white hover:bg-white/10 transition-colors"
            >
              Services
            </Link>
            <Link
              href="/#why-us"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-lg font-bold text-white hover:bg-white/10 transition-colors"
            >
              Why Us
            </Link>
            <Link
              href="/#process"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-lg font-bold text-white hover:bg-white/10 transition-colors"
            >
              Our Process
            </Link>
          </div>

          {/* Footer Action Button */}
          <div className="p-6 border-t border-white/20">
            <Link
              href="/#contact"
              onClick={() => setIsOpen(false)}
              className="block text-center px-5 py-3 rounded-lg text-base font-bold text-[#133373] bg-white shadow-sm hover:bg-gray-100 transition-colors"
            >
              Let&apos;s Talk
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
