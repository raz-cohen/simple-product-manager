import React, { useState } from 'react';
import { useProducts, useCreateProduct, useUpdateProduct, useDeleteProduct, useBulkUpdatePrice, calculateFinalPrice } from '../api';
import type { Product } from '../api';
import { Link } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2, Plus, X, Percent } from 'lucide-react';
import { useForm } from 'react-hook-form';

type CreateProductData = Omit<Product, 'id'>;

interface ProductFormProps {
  initialData?: Product;
  onSubmit: (data: CreateProductData) => void;
  onCancel: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ initialData, onSubmit, onCancel }) => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm<CreateProductData>({
    defaultValues: initialData || {
      name: '',
      price: 0,
      category: '',
      description: '',
      discountPercent: 0,
    }
  });

  const price = watch('price');
  const discountPercent = watch('discountPercent');
  const finalPrice = calculateFinalPrice(price || 0, discountPercent || 0);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">{initialData ? 'Edit Product' : 'Add New Product'}</h2>
          <button onClick={onCancel} className="text-gray-500 hover:text-gray-700"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input {...register('name', { required: 'Name is required' })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2" />
            {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Price</label>
            <input type="number" step="0.01" {...register('price', { required: 'Price is required', min: 0, valueAsNumber: true })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2" />
             {errors.price && <span className="text-red-500 text-sm">{errors.price.message}</span>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Discount %</label>
            <input type="number" step="0.01" min="0" max="100" {...register('discountPercent', { min: 0, max: 100, valueAsNumber: true })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2" placeholder="0" />
             {errors.discountPercent && <span className="text-red-500 text-sm">{errors.discountPercent.message}</span>}
          </div>
          {discountPercent > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
              <p className="text-sm text-gray-600">
                Final Price: <span className="font-bold text-blue-600">${finalPrice.toFixed(2)}</span>
                {' '}(${price?.toFixed(2)} - {discountPercent}%)
              </p>
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-gray-700">Category</label>
            <input {...register('category', { required: 'Category is required' })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2" />
             {errors.category && <span className="text-red-500 text-sm">{errors.category.message}</span>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea {...register('description', { required: 'Description is required' })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2" rows={3} />
             {errors.description && <span className="text-red-500 text-sm">{errors.description.message}</span>}
          </div>
          <div className="flex justify-end gap-2 mt-6">
            <button type="button" onClick={onCancel} className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200">Cancel</button>
            <button type="submit" className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const AdminDashboard: React.FC = () => {
  const [page, setPage] = useState(1);
  const { data, isLoading } = useProducts({ page, limit: 10 });
  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct();
  const deleteMutation = useDeleteProduct();
  const bulkUpdateMutation = useBulkUpdatePrice();
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | undefined>(undefined);
  
  // Bulk Selection State
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [isBulkMode, setIsBulkMode] = useState(false);

  const toggleSelection = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (data && selectedIds.length === data.data.length) {
        setSelectedIds([]);
    } else if (data) {
        setSelectedIds(data.data.map(p => p.id));
    }
  };

  const handleBulkUpdate = () => {
    if (selectedIds.length === 0) return;
    if (discountPercent < 0 || discountPercent > 100) {
        alert("Please enter a valid discount percentage (0-100).");
        return;
    }

    bulkUpdateMutation.mutate({ ids: selectedIds, discountPercent }, {
        onSuccess: () => {
            setSelectedIds([]);
            setDiscountPercent(0);
            setIsBulkMode(false);
            alert("Bulk update successful!");
        }
    });
  };

  const handleRemoveDiscount = () => {
    if (selectedIds.length === 0) return;

    bulkUpdateMutation.mutate({ ids: selectedIds, discountPercent: 0 }, {
        onSuccess: () => {
            setSelectedIds([]);
            setDiscountPercent(0);
            setIsBulkMode(false);
            alert("Discount removed successfully!");
        }
    });
  };


  const handleCreate = (data: CreateProductData) => {
    createMutation.mutate(data, {
      onSuccess: () => setIsFormOpen(false),
    });
  };

  const handleUpdate = (data: CreateProductData) => {
    if (editingProduct) {
      updateMutation.mutate({ id: editingProduct.id, data }, {
        onSuccess: () => {
          setIsFormOpen(false);
          setEditingProduct(undefined);
        },
      });
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="container mx-auto p-6">
      <header className="mb-8 flex justify-between items-center">
        <div className="flex items-center gap-4">
            <Link to="/" className="text-gray-500 hover:text-gray-700"><ArrowLeft size={24} /></Link>
            <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        </div>
        <div className="flex gap-2">
            <button 
                onClick={() => setIsBulkMode(!isBulkMode)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${isBulkMode ? 'bg-gray-200 text-gray-800' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'}`}
            >
                <Percent size={20} />
                {isBulkMode ? 'Cancel Bulk Mode' : 'Bulk Price Update'}
            </button>
            <button 
                onClick={() => { setEditingProduct(undefined); setIsFormOpen(true); }}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
                <Plus size={20} />
                Add Product
            </button>
        </div>
      </header>

      {isBulkMode && (
        <div className="mb-6 bg-blue-50 border border-blue-200 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-4">
                    <span className="font-medium text-blue-900">{selectedIds.length} products selected</span>
                    <div className="flex items-center gap-2">
                        <label className="text-sm text-blue-800">Discount %:</label>
                        <input 
                            type="number" 
                            min="0" 
                            max="100" 
                            value={discountPercent} 
                            onChange={(e) => setDiscountPercent(Number(e.target.value))}
                            className="w-20 px-2 py-1 border border-blue-300 rounded focus:outline-none focus:border-blue-500" 
                        />
                    </div>
                </div>
                <div className="flex gap-2">
                    <button 
                        onClick={handleRemoveDiscount}
                        disabled={selectedIds.length === 0 || bulkUpdateMutation.isPending}
                        className="bg-gray-600 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                        Remove Discount
                    </button>
                    <button 
                        onClick={handleBulkUpdate}
                        disabled={selectedIds.length === 0 || bulkUpdateMutation.isPending}
                        className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                        {bulkUpdateMutation.isPending ? 'Updating...' : 'Apply Discount'}
                    </button>
                </div>
            </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {isBulkMode && (
                  <th className="px-6 py-3 text-left w-10">
                      <input 
                        type="checkbox" 
                        checked={data?.data.length === selectedIds.length && data?.data.length > 0}
                        onChange={handleSelectAll}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                  </th>
              )}
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Discount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Final Price</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data?.data.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50">
                {isBulkMode && (
                    <td className="px-6 py-4 whitespace-nowrap">
                        <input 
                            type="checkbox" 
                            checked={selectedIds.includes(product.id)}
                            onChange={() => toggleSelection(product.id)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                    </td>
                )}
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{product.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.category}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${product.price.toFixed(2)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  {product.discountPercent > 0 ? (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {product.discountPercent}% off
                    </span>
                  ) : (
                    <span className="text-gray-400">—</span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  {product.discountPercent > 0 ? (
                    <span className="font-bold text-blue-600">
                      ${calculateFinalPrice(product.price, product.discountPercent).toFixed(2)}
                    </span>
                  ) : (
                    <span className="text-gray-900">${product.price.toFixed(2)}</span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button 
                    onClick={() => { setEditingProduct(product); setIsFormOpen(true); }}
                    className="text-indigo-600 hover:text-indigo-900 mr-4"
                  >
                    <Edit size={18} />
                  </button>
                  <button 
                    onClick={() => handleDelete(product.id)}
                    className="text-red-600 hover:text-red-900"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

       {/* Pagination */}
       {data && data.totalPages > 1 && (
        <div className="flex justify-center mt-6 gap-2">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          >
            Previous
          </button>
          <span className="px-4 py-2 text-gray-600">
            Page {page} of {data.totalPages}
          </span>
          <button
            onClick={() => setPage(p => Math.min(data.totalPages, p + 1))}
            disabled={page === data.totalPages}
            className="px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          >
            Next
          </button>
        </div>
      )}

      {isFormOpen && (
        <ProductForm 
            initialData={editingProduct} 
            onSubmit={editingProduct ? handleUpdate : handleCreate} 
            onCancel={() => setIsFormOpen(false)} 
        />
      )}
    </div>
  );
};

