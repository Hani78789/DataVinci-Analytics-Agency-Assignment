import React, { useState } from 'react';

const ProductOptions = () => {
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState('one-time');
  const [selectedVariant, setSelectedVariant] = useState('24+');

  const variants = [
    { label: 'UMF 5+', price: 24.99, mgo: '263+' },
    { label: 'UMF 10+', price: 34.99, mgo: '514+' },
    { label: 'UMF 15+', price: 44.99, mgo: '829+' },
    { label: 'UMF 20+', price: 54.99, mgo: '1122+' },
    { label: 'UMF 24+', price: 64.99, mgo: '1450+', featured: true }
  ];

  return (
    <div className="hidden lg:block bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div></div>
          
          <div className="space-y-6">
            {/* Variants Grid */}
            <div>
              <h4 className="font-medium text-gray-900 mb-4">SIZE / WHAT SIZE ONLY:</h4>
              <div className="grid grid-cols-2 gap-3">
                {variants.map((variant) => (
                  <button
                    key={variant.label}
                    onClick={() => setSelectedVariant(variant.label)}
                    className={`p-4 border rounded-lg text-center transition-all hover:shadow-md ${
                      selectedVariant === variant.label
                        ? 'border-purple-600 bg-purple-50 ring-2 ring-purple-200'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className="font-medium text-gray-900">{variant.label}</div>
                    <div className="text-sm text-gray-600">MGO {variant.mgo}</div>
                    <div className="text-lg font-bold text-gray-900 mt-1">${variant.price}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Purchase Options */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">PURCHASE OPTIONS (SELECT ONE):</h4>
              
              <div className="space-y-3">
                <div className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedOption === 'one-time' ? 'border-purple-600 bg-purple-50' : 'border-gray-200 bg-white hover:bg-gray-50'
                }`}>
                  <div className="flex items-center">
                    <input
                      type="radio"
                      id="one-time-desktop"
                      name="purchase-option-desktop"
                      value="one-time"
                      checked={selectedOption === 'one-time'}
                      onChange={(e) => setSelectedOption(e.target.value)}
                      className="mr-3 text-purple-600 focus:ring-purple-500"
                    />
                    <label htmlFor="one-time-desktop" className="font-medium text-gray-900">One-time</label>
                  </div>
                  <span className="font-bold text-gray-900">$64.99</span>
                </div>

                <div className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedOption === 'subscribe' ? 'border-purple-600 bg-purple-50' : 'border-gray-200 bg-white hover:bg-gray-50'
                }`}>
                  <div className="flex items-center">
                    <input
                      type="radio"
                      id="subscribe-desktop"
                      name="purchase-option-desktop"
                      value="subscribe"
                      checked={selectedOption === 'subscribe'}
                      onChange={(e) => setSelectedOption(e.target.value)}
                      className="mr-3 text-purple-600 focus:ring-purple-500"
                    />
                    <div>
                      <label htmlFor="subscribe-desktop" className="font-medium text-gray-900">Subscribe & Save</label>
                      <div className="text-sm text-purple-600 hover:text-purple-700">What is a subscription?</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-gray-900">$58.49</div>
                    <div className="text-sm text-green-600">Save 10%</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quantity Selector */}
            <div>
              <h4 className="font-medium text-gray-900 mb-3">SELECT QUANTITY:</h4>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50 font-medium text-gray-600"
                >
                  -
                </button>
                <span className="text-xl font-medium w-16 text-center bg-white border border-gray-300 rounded-lg py-2">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50 font-medium text-gray-600"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button className="w-full bg-gray-800 text-white py-4 rounded-lg font-medium hover:bg-gray-900 transition-colors text-lg">
              ADD TO CART
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductOptions;