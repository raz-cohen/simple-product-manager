import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProduct } from '../api';
import { ArrowLeft } from 'lucide-react';

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: product, isLoading, isError } = useProduct(id || '');

  if (isLoading) return <div className="p-8 text-center">Loading product...</div>;
  if (isError || !product) return <div className="p-8 text-center text-red-500">Product not found.</div>;

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <Link to="/" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6">
        <ArrowLeft size={20} className="mr-2" />
        Back to Catalog
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden md:flex">
        <div className="md:w-1/2 bg-gray-50 flex items-center justify-center p-12 text-gray-300">
           {/* Placeholder for larger image */}
           <span className="text-8xl">📦</span>
        </div>
        <div className="p-8 md:w-1/2 flex flex-col justify-center">
          <div className="mb-4">
            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">{product.category}</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
          <p className="text-gray-600 mb-8 leading-relaxed">
            {product.description}
          </p>
          <div className="mt-auto pt-6 border-t border-gray-100">
            <p className="text-sm text-gray-500">Price</p>
            <p className="text-4xl font-bold text-blue-600">${product.price.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

