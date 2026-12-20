import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-[#354550] text-white py-12 mt-auto border-t-4 border-[#4885AF]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Column 1: About School */}
          <div className="fade-in-up">
            <h2 className="text-2xl font-bold mb-4">BMS School</h2>
            <p className="text-gray-300 leading-relaxed">
              Shaping Bright Minds for a Better Tomorrow. Hamara uddeshya har bacche ko ek surakshit
              aur prerak vatavaran pradan karna hai jahan wo apni pratibha ko nikaar sakein.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="fade-in-up">
            <h2 className="text-xl font-bold mb-4 border-b-2 border-[#4885AF] w-fit">Quick Links</h2>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/" className="hover:text-[#4885AF] transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#4885AF] transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-[#4885AF] transition-colors">Facilities</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#4885AF] transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="fade-in-up">
            <h2 className="text-xl font-bold mb-4 border-b-2 border-[#4885AF] w-fit">Get In Touch</h2>
            <div className="space-y-3 text-gray-300">
              <p>📍 BMS School in Bansi Siddharth Nagar</p>
              <p>📞 +91 98765 43210</p>
              <p>✉️ info@bmsschool.com</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-600 text-center">
          <div className="fade-in-up">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} BMS School. All rights reserved.
            </p>
            <p className="mt-2 text-lg font-bold tracking-wide text-[#4885AF]">
              Design by Aryan Srivastav
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;