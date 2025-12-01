import React from 'react';
import { Link } from 'react-router-dom';
import { calculateFinalPrice } from '../api';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  discountPercent: number;
}

interface ProductGridProps {
  products: Product[];
}

export const ProductGrid: React.FC<ProductGridProps> = React.memo(({ products }) => {
  if (products.length === 0) {
    return <div className="text-center text-gray-500 py-12">No products found.</div>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <Link
          key={product.id}
          to={`/products/${product.id}`}
          className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 overflow-hidden flex flex-col"
        >
          <div className="h-48 bg-gray-100 flex items-center justify-center text-gray-400">
            {/* Placeholder for image */}
            <span className="text-4xl">📦</span>
          </div>
          <div className="p-4 flex-1 flex flex-col">
            <h3 className="font-semibold text-lg text-gray-900 mb-1">{product.name}</h3>
            <p className="text-sm text-gray-500 mb-2">{product.category}</p>
            <div className="mt-auto">
              {product.discountPercent > 0 ? (
                <div className="mb-2">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-gray-400 line-through text-sm">${product.price.toFixed(2)}</span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                      {product.discountPercent}% off
                    </span>
                  </div>
                  <span className="font-bold text-xl text-blue-600">
                    ${calculateFinalPrice(product.price, product.discountPercent).toFixed(2)}
                  </span>
                </div>
              ) : (
                <span className="font-bold text-xl text-blue-600">${product.price.toFixed(2)}</span>
              )}
              <div className="mt-2 text-right">
                <span className="text-xs text-blue-500 hover:underline">View Details</span>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
});

ProductGrid.displayName = 'ProductGrid';

