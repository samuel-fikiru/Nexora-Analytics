import React from "react";

const Footer = () => {
  return (
    <footer>
      <div>
        <h1 className="font-bold text-3xl">Nexora Analytics</h1>
        <p>
          Nexora Analytics helps businesses turn complex data into clear,
          actionable insights. Our platform makes it easier to monitor
          performance, understand customers, and make confident business
          decisions.
        </p>
        <div className="icons"></div>
      </div>
      <div>
        <div>
          <h3 className="font-semibold text-lg mb-4">Company</h3>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li>
              <a href="/about" className="hover:text-white">
                About Us
              </a>
            </li>
            <li>
              <a href="/careers" className="hover:text-white">
                Careers
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-white">
                Contact Us
              </a>
            </li>
            <li>
              <a href="/blog" className="hover:text-white">
                Insights & Blog
              </a>
            </li>
            <li>
              <a href="/newsroom" className="hover:text-white">
                Newsroom
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-4">Support</h3>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li>
              <a href="/support" className="hover:text-white">
                Customer Support
              </a>
            </li>
            <li>
              <a href="/help" className="hover:text-white">
                Help Center
              </a>
            </li>
            <li>
              <a href="/faq" className="hover:text-white">
                FAQs
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-4">Solutions</h3>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li>
              <a href="/analytics" className="hover:text-white">
                Business Analytics
              </a>
            </li>
            <li>
              <a href="/reporting" className="hover:text-white">
                Data Reporting
              </a>
            </li>
            <li>
              <a href="/partners" className="hover:text-white">
                Partners
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-4">Legal</h3>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li>
              <a href="/privacy" className="hover:text-white">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="/terms" className="hover:text-white">
                Terms & Conditions
              </a>
            </li>
            <li>
              <a href="/cookies" className="hover:text-white">
                Cookie Policy
              </a>
            </li>
            <li>
              <a href="/accessibility" className="hover:text-white">
                Accessibility
              </a>
            </li>
          </ul>
        </div>
        <div className="max-w-7xl mx-auto border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Nexora Analytics. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
