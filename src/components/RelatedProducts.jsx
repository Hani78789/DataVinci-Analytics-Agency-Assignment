import React from 'react';

const RelatedProducts = () => {
  const relatedProducts = [
    {
      id: 1,
      name: 'UMF 15+ Manuka Honey',
      image: 'https://images.pexels.com/photos/4021779/pexels-photo-4021779.jpeg?auto=compress&cs=tinysrgb&w=300',
      price: 44.99
    },
    {
      id: 2,
      name: 'UMF 10+ Manuka Honey',
      image: 'https://images.pexels.com/photos/4022108/pexels-photo-4022108.jpeg?auto=compress&cs=tinysrgb&w=300',
      price: 34.99
    },
    {
      id: 3,
      name: 'UMF 5+ Manuka Honey',
      image: 'https://images.pexels.com/photos/4022110/pexels-photo-4022110.jpeg?auto=compress&cs=tinysrgb&w=300',
      price: 24.99
    }
  ];

  return (
    <div className="lg:hidden bg-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-3 gap-4">
          {relatedProducts.map((product) => (
            <div key={product.id} className="text-center">
              <div className="bg-gray-50 rounded-lg p-4 mb-2">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-20 object-contain"
                />
              </div>
              <div className="text-xs font-medium text-gray-900 mb-1">
                {product.name}
              </div>
              <div className="text-xs text-gray-600">
                ${product.price}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RelatedProducts;