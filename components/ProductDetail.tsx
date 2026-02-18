
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

interface ProductDetailProps {
  onAddToCart: (p: Product, size: string, quantity: number) => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ onAddToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find(p => p.id === id);
  
  const [selectedImage, setSelectedImage] = useState(product?.image || '');
  const [selectedSize, setSelectedSize] = useState('38');
  const [quantity, setQuantity] = useState(1);
  const sizes = ['36', '37', '38', '39', '40', '41'];

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-gray-500 mb-4">Product not found.</p>
        <button onClick={() => navigate('/')} className="text-orange-600 font-bold underline">Go Back Home</button>
      </div>
    );
  }

  const allImages = product.images || [product.image];

  return (
    <div className="max-w-6xl mx-auto bg-white min-h-screen pb-24">
      <div className="flex flex-col md:flex-row">
        {/* Images Section */}
        <div className="md:w-1/2 p-4 md:sticky md:top-20 h-fit">
          <div className="aspect-square rounded-2xl overflow-hidden border border-gray-100 shadow-sm mb-4">
            <img src={selectedImage} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex gap-2 overflow-x-auto hide-scrollbar">
            {allImages.map((img, i) => (
              <button 
                key={i} 
                onClick={() => setSelectedImage(img)}
                className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${selectedImage === img ? 'border-orange-600 scale-95' : 'border-transparent'}`}
              >
                <img src={img} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Details Section */}
        <div className="md:w-1/2 p-6 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-orange-600">{product.category}</span>
              <div className="bg-orange-50 text-orange-700 text-[10px] px-2 py-1 rounded font-bold">Best Seller</div>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 leading-tight mb-2">{product.name}</h1>
            <div className="flex items-center gap-2">
              <div className="flex text-yellow-400 text-sm">
                {"★".repeat(Math.floor(product.rating))}
                {product.rating % 1 !== 0 && "☆"}
              </div>
              <span className="text-sm font-medium text-gray-500 underline">{product.reviews} reviews</span>
              <span className="text-gray-300">|</span>
              <span className="text-sm text-gray-500">{product.soldCount} people bought this</span>
            </div>
          </div>

          <div className="bg-orange-50 p-4 rounded-xl">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-orange-600">₦{product.price.toLocaleString()}</span>
              <span className="text-base text-gray-400 line-through">₦{product.originalPrice.toLocaleString()}</span>
              <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded ml-auto">-{product.discount}% OFF</span>
            </div>
            <p className="text-[10px] text-orange-700 mt-1 font-medium">✨ Limited time offer. Free shipping included!</p>
          </div>
          
          <div className="flex items-end gap-4">
            <div>
              <h3 className="text-sm font-bold text-gray-900 mb-3">Quantity</h3>
              <div className="flex items-center gap-3 border rounded-lg px-2 py-2">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="text-gray-400 text-lg font-bold w-6">-</button>
                <span className="text-sm font-bold w-6 text-center">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)} className="text-orange-600 text-lg font-bold w-6">+</button>
              </div>
            </div>
            <div className='flex-grow'>
              <h3 className="text-sm font-bold text-gray-900 mb-3">Select Size (EU)</h3>
              <div className="grid grid-cols-6 gap-2">
                {sizes.map(size => (
                  <button 
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 rounded-lg text-sm font-bold border transition-all ${selectedSize === size ? 'border-orange-600 bg-orange-50 text-orange-600' : 'border-gray-200 text-gray-600'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-2">Product Description</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="space-y-4 pt-4">
            <h3 className="text-sm font-bold text-gray-900 flex items-center justify-between">
              Customer Reviews
              <span className="text-orange-600 text-xs cursor-pointer">Write a review</span>
            </h3>
            {product.reviewsList?.map(review => (
              <div key={review.id} className="border-b border-gray-100 pb-4">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold">{review.user}</span>
                  <span className="text-[10px] text-gray-400">{review.date}</span>
                </div>
                <div className="flex text-yellow-400 text-[10px] mb-2">
                  {"★".repeat(review.rating)}
                </div>
                <p className="text-xs text-gray-600">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-sm border-t border-gray-100 flex items-center gap-4 z-40">
        <div className="text-left">
            <div className="text-xs text-gray-500">Total Price</div>
            <div className="font-bold text-xl text-orange-600">₦{(product.price * quantity).toLocaleString()}</div>
        </div>
        <button 
          onClick={() => onAddToCart(product, selectedSize, quantity)}
          className="flex-grow bg-orange-600 text-white font-bold rounded-xl shadow-lg shadow-orange-200 active:scale-95 transition-transform h-14"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};
