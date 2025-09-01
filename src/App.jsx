import React from 'react';
import Header from './components/Header';
import ProductHero from './components/ProductHero';
import ProductDetails from './components/ProductDetails';
import ProductGallery from './components/ProductGallery';
import ProductOptions from './components/ProductOptions';
import RelatedProducts from './components/RelatedProducts';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <ProductHero />
      <ProductDetails />
      <ProductGallery />
      <ProductOptions />
      <RelatedProducts />
      <Footer />
    </div>
  );
}

export default App;