import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Delivery */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">DELIVERY</h3>
            <p className="text-sm text-gray-600 mb-2">FREE STANDARD DELIVERY OVER $60</p>
            <div className="space-y-2 text-xs text-gray-500">
              <div>STANDARD DELIVERY: 3-5 business days</div>
              <div>EXPRESS DELIVERY: 1-2 business days</div>
            </div>
          </div>

          {/* After Pay */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">AFTER PAY</h3>
            <p className="text-sm text-gray-600">4 interest free payments of $16.25</p>
            <div className="mt-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs bg-green-100 text-green-800">
                ⚡ Afterpay
              </span>
            </div>
          </div>

          {/* Gift Card */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">GIFT CARD</h3>
            <div className="text-sm text-gray-600 space-y-1">
              <div>UMF 5+: $24.99</div>
              <div>UMF 10+: $34.99</div>
              <div>UMF 15+: $44.99</div>
              <div>UMF 20+: $54.99</div>
              <div>UMF 24+: $64.99</div>
            </div>
          </div>

          {/* Trust Signals */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">TRUST PROFILE</h3>
            <p className="text-sm text-gray-600">Over 10 Reviews</p>
            <div className="flex items-center mt-2">
              <div className="flex text-yellow-400">
                {[1,2,3,4,5].map((star) => (
                  <span key={star}>★</span>
                ))}
              </div>
              <span className="ml-2 text-sm text-gray-600">5.0 / 5 Reviews</span>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-gray-200 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-500">
              © 2025 New Zealand Honey Co. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-sm text-gray-500 hover:text-gray-700">Privacy Policy</a>
              <a href="#" className="text-sm text-gray-500 hover:text-gray-700">Terms of Service</a>
              <a href="#" className="text-sm text-gray-500 hover:text-gray-700">Returns</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;