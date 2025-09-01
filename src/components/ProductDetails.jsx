import React, { useState } from 'react';
import { StarIcon } from '@heroicons/react/24/solid';
import { StarIcon as StarOutlineIcon } from '@heroicons/react/24/outline';
import { ChevronRightIcon } from '@heroicons/react/24/outline';
import firstImg from "../assets/1.png";
import secondImg from "../assets/2.png";
import thirdImg from "../assets/3.png";
import listImg from "../assets/List.png";

const ProductDetails = () => {
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState('one-time');
  const [selectedVariant, setSelectedVariant] = useState('24+');

  const variants = [
    { label: 'UMF 5+', price: 24.99 },
    { label: 'UMF 10+', price: 34.99 },
    { label: 'UMF 15+', price: 44.99 },
    { label: 'UMF 20+', price: 54.99 },
    { label: 'UMF 24+', price: 64.99 }
  ];

  const renderStars = (rating) => {
    return (
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <div key={star}>
            {star <= rating ? (
              <StarIcon className="h-4 w-4 text-yellow-400" />
            ) : (
              <StarOutlineIcon className="h-4 w-4 text-gray-300" />
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Left side - Product Image */}
          <div className="flex justify-center">
            <img 
              src={listImg} 
              alt="Manuka honey product details" 
              className="w-full max-w-md object-contain"
            />
          </div>

          {/* Right side - Product Details */}
          <div className="space-y-6">
            {/* Variants */}
            <div>
              <h4 className="font-medium text-gray-900 mb-3">SIZE / WHAT SIZE ONLY:</h4>
              <div className="grid grid-cols-2 gap-2">
                {variants.map((variant) => (
                  <button
                    key={variant.label}
                    onClick={() => setSelectedVariant(variant.label)}
                    className={`p-3 border rounded-lg text-center transition-colors ${
                      selectedVariant === variant.label
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-medium">{variant.label}</div>
                    <div className="text-sm text-gray-600">${variant.price.toFixed(2)}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Purchase Options */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">PURCHASE OPTIONS (SELECT ONE):</h4>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center">
                    <input
                      type="radio"
                      id="one-time"
                      name="purchase-option"
                      value="one-time"
                      checked={selectedOption === 'one-time'}
                      onChange={(e) => setSelectedOption(e.target.value)}
                      className="mr-3"
                    />
                    <label htmlFor="one-time" className="font-medium">One-time</label>
                  </div>
                  <span className="font-bold">$64.99</span>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center">
                    <input
                      type="radio"
                      id="subscribe"
                      name="purchase-option"
                      value="subscribe"
                      checked={selectedOption === 'subscribe'}
                      onChange={(e) => setSelectedOption(e.target.value)}
                      className="mr-3"
                    />
                    <div>
                      <label htmlFor="subscribe" className="font-medium">Subscribe & Save</label>
                      <div className="text-sm text-purple-600">What is a subscription?</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">$58.49</div>
                    <div className="text-sm text-green-600">Save 10%</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h4 className="font-medium text-gray-900 mb-3">SELECT QUANTITY:</h4>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50"
                >
                  -
                </button>
                <span className="text-xl font-medium w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <button className="w-full bg-gray-800 text-white py-4 rounded-lg font-medium hover:bg-gray-900 transition-colors">
              ADD TO CART
            </button>

            {/* Beauty Bundle */}
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="font-medium">Beauty Bundle</span>
                <ChevronRightIcon className="h-5 w-5 text-gray-400" />
              </div>
            </div>

            {/* Bundle Options */}
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center">
                <img src={firstImg} alt="UMF 24+" className="w-full h-16 object-contain mb-2" />
                <div className="text-xs font-medium">UMF 24+</div>
                <div className="text-xs text-gray-600">250g</div>
              </div>
              <div className="text-center">
                <img src={secondImg} alt="UMF 24+" className="w-full h-16 object-contain mb-2" />
                <div className="text-xs font-medium">UMF 24+</div>
                <div className="text-xs text-gray-600">250g</div>
              </div>
              <div className="text-center">
                <img src={thirdImg} alt="Wooden Spoon" className="w-full h-16 object-contain mb-2" />
                <div className="text-xs font-medium">Wooden Spoon</div>
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <span>Subtotal: $40.98 USD</span>
                <span className="text-green-600 text-sm">Save 37%</span>
              </div>
              <button className="w-full bg-gray-800 text-white py-3 rounded-lg font-medium hover:bg-gray-900 transition-colors">
                ADD BUNDLE TO CART
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;