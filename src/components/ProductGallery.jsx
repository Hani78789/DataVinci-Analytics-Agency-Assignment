import React from 'react';
import { StarIcon } from '@heroicons/react/24/solid';
import { StarIcon as StarOutlineIcon } from '@heroicons/react/24/outline';
import firstImg from "../assets/1.png";
import secondImg from "../assets/2.png";
import thirdImg from "../assets/3.png";
import fourthImg from "../assets/4.png";
import fifthImg from "../assets/5.png";
import sixthImg from "../assets/6.png";
import seventhImg from "../assets/7.png";

const ProductGallery = () => {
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

  const galleryImages = [
    { src: firstImg, alt: 'Manuka honey jar on wooden surface' },
    { src: secondImg, alt: 'Hand holding honey jar' },
    { src: thirdImg, alt: 'Person enjoying honey' },
    { src: fourthImg, alt: 'Honey with wooden spoon' },
    { src: fifthImg, alt: 'Natural honey preparation' },
    { src: sixthImg, alt: 'Honey dripping naturally' },
    { src: seventhImg, alt: 'Additional honey image' }
  ];

  return (
    <div className="bg-white py-8 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Left side - Image Gallery */}
          <div className="grid grid-cols-2 gap-4">
            {galleryImages.map((image, index) => (
              <div key={index} className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>

          {/* Right side - Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                Manuka Honey
              </h1>
              <h2 className="text-xl lg:text-2xl text-gray-700 mb-4">
                UMF 24+<br />
                MGO 1122+
              </h2>
              
              <button className="text-sm text-purple-600 hover:text-purple-700 mb-6 flex items-center">
                <span className="w-4 h-4 bg-purple-600 rounded-full mr-2 flex items-center justify-center">
                  <span className="text-white text-xs">?</span>
                </span>
                What is UMF and MGO?
              </button>
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-2">
              <div className="flex">
                {renderStars(5)}
              </div>
              <span className="text-sm text-gray-600">(143 Reviews)</span>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">The Optimum</h3>
              <p className="text-gray-600 leading-relaxed">
                Our finest honey in the raw and with the highest potency. Our UMF 24+ Manuka 
                honey is powerfully active, sourced from wild and rugged locations around 
                Aotearoa New Zealand and goes to great lengths to keep the life essence 
                characteristics that make it so delicious.
              </p>
            </div>

            {/* Certifications */}
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 text-xs font-bold">✓</span>
                </div>
                <span className="text-xs mt-1">Organic</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 text-xs font-bold">N</span>
                </div>
                <span className="text-xs mt-1">Natural</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 text-xs font-bold">O</span>
                </div>
                <span className="text-xs mt-1">Origin</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                  <span className="text-gray-600 text-xs font-bold">H</span>
                </div>
                <span className="text-xs mt-1">Healthy</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 text-xs font-bold">K</span>
                </div>
                <span className="text-xs mt-1">Quality</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 text-xs font-bold">M</span>
                </div>
                <span className="text-xs mt-1">Manuka</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductGallery;