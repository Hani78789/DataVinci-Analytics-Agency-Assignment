import React, { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import containerpis from "../assets/Container.png"

const ProductHero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const productImages = [
    containerpis
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % productImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length);
  };

  return (
    <div className="relative bg-gradient-to-br from-purple-100 to-pink-100 min-h-screen md:min-h-0">
      {/* Decorative purple shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-purple-500 rounded-full opacity-20 transform rotate-12"></div>
        <div className="absolute top-40 right-16 w-24 h-24 bg-purple-600 rounded-full opacity-15"></div>
        <div className="absolute bottom-32 left-20 w-40 h-40 bg-purple-400 rounded-full opacity-10 transform -rotate-12"></div>
        <div className="absolute top-60 left-1/2 w-20 h-20 bg-purple-700 rounded-full opacity-25 transform rotate-45"></div>
      </div>

      <div className="container mx-auto px-4 py-8 md:py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Product Image Section */}
          <div className="relative">
            <div className="relative bg-white rounded-2xl shadow-lg p-8 md:p-12">
              <img
                src={productImages[currentImageIndex]}
                alt="Manuka Honey UMF 24+ MGO 1122+"
                className="w-full h-64 md:h-80 object-contain"
              />
              
              {/* Navigation arrows */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white shadow-md rounded-full p-2 hover:bg-gray-50 transition-colors"
              >
                <ChevronLeftIcon className="h-5 w-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white shadow-md rounded-full p-2 hover:bg-gray-50 transition-colors"
              >
                <ChevronRightIcon className="h-5 w-5" />
              </button>
            </div>

            {/* Thumbnail navigation */}
            <div className="flex justify-center mt-4 space-x-2">
              {productImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentImageIndex ? 'bg-purple-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Product Info Section - Mobile */}
          <div className="lg:hidden">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Manuka Honey
            </h1>
            <h2 className="text-2xl text-gray-700 mb-6">
              UMF 24+<br />
              MGO 1122+
            </h2>
            
            <button className="text-sm text-purple-600 hover:text-purple-700 mb-6 flex items-center">
              <span className="w-4 h-4 bg-purple-600 rounded-full mr-2 flex items-center justify-center">
                <span className="text-white text-xs">?</span>
              </span>
              What is UMF and MGO?
            </button>

            <div className="bg-white rounded-lg p-6 mb-6">
              <h3 className="font-semibold mb-4">UMF</h3>
              <p className="text-sm text-gray-600 mb-4">
                UMF is the strength and purity rating of Manuka honey.
              </p>
              
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-yellow-400 to-red-500 h-2 rounded-full" style={{width: '90%'}}></div>
                </div>
                <span className="text-sm font-medium">24+</span>
              </div>
              
              <p className="text-xs text-gray-500 mb-4">
                The higher the number, the greater the potency and rarity of Manuka honey.
              </p>

              <h3 className="font-semibold mb-2">MGO</h3>
              <p className="text-sm text-gray-600 mb-4">
                MGO is the key natural compound that gives Manuka honey its special antibacterial strength.
              </p>
              
              <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                <span>263+</span>
                <span>514+</span>
                <span>829+</span>
                <span>1122+</span>
                <span>1450+</span>
                <span>1923+</span>
              </div>
              
              <p className="text-xs text-gray-500">
                The higher the number, the higher the antibacterial properties in the honey.
              </p>
            </div>

            <button className="w-full bg-orange-400 text-white py-3 rounded-lg font-medium hover:bg-orange-500 transition-colors">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductHero;