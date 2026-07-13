import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Shield, Truck, RotateCcw, Headphones } from 'lucide-react';

const footerLinks = {
  'About': ['About Us', 'Careers', 'Press', 'Corporate Information'],
  'Help': ['Payments', 'Shipping', 'Cancellation & Returns', 'FAQ', 'Report Infringement'],
  'Policy': ['Return Policy', 'Terms of Use', 'Security', 'Privacy Policy', 'Sitemap'],
  'Social': ['Facebook', 'Twitter', 'YouTube', 'Instagram'],
};

const features = [
  { icon: Truck, label: 'Free Delivery', sub: 'On orders above ₹500' },
  { icon: RotateCcw, label: '10-Day Returns', sub: 'Easy hassle-free returns' },
  { icon: Shield, label: '100% Secure', sub: 'Verified payments & sellers' },
  { icon: Headphones, label: '24/7 Support', sub: 'Dedicated customer service' },
];

function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 mt-12" role="contentinfo">
      {/* Feature strip */}
      <div className="border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map(({ icon: Icon, label, sub }) => (
            <div key={label} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center shrink-0">
                <Icon size={20} className="text-yellow-400" aria-hidden="true" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">{label}</p>
                <p className="text-xs text-gray-400">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main footer links */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
        {Object.entries(footerLinks).map(([category, links]) => (
          <div key={category}>
            <h3 className="text-white font-bold text-sm uppercase tracking-wide mb-3">
              {category}
            </h3>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link}>
                  <Link
                    to="#"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500 text-center md:text-left">
            © {new Date().getFullYear()} Shopkart Internet Pvt. Ltd. All rights reserved.
          </p>

          {/* Payment icons placeholder */}
          <div className="flex items-center gap-2">
            {['VISA', 'MC', 'UPI', 'NB', 'EMI'].map((p) => (
              <span
                key={p}
                className="text-[10px] font-bold bg-gray-700 text-gray-300 px-1.5 py-0.5 rounded"
              >
                {p}
              </span>
            ))}
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {[
              { icon: Facebook, label: 'Facebook' },
              { icon: Twitter, label: 'Twitter' },
              { icon: Instagram, label: 'Instagram' },
              { icon: Youtube, label: 'YouTube' },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center hover:bg-blue-600 transition-colors"
                aria-label={label}
              >
                <Icon size={14} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
