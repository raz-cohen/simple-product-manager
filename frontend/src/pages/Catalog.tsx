import React, { useState, useCallback } from 'react';
import { useProducts } from '../api';
import { Link } from 'react-router-dom';
import { SearchBar } from '../components/SearchBar';
import { ProductGrid } from '../components/ProductGrid';
import { Pagination } from '../components/Pagination';
import { useDebounce } from '../hooks/useDebounce';

export const Catalog: React.FC = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data, isLoading, isError } = useProducts({ page, limit: 12, search: debouncedSearch });

  const handleSearchChange = useCallback((value: string) => {
    setSearch(value);
    setPage(1); // Reset to page 1 immediately when user types
  }, []);

  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage);
  }, []);

  return (
    <div className="container mx-auto p-6">
      <header className="mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <h1 className="text-3xl font-bold text-gray-800">Product Catalog</h1>
        <SearchBar value={search} onChange={handleSearchChange} />
        <Link to="/admin" className="text-blue-600 hover:text-blue-800 underline">Admin Dashboard</Link>
      </header>

      {isLoading ? (
        <div className="p-8 text-center">Loading products...</div>
      ) : isError ? (
        <div className="p-8 text-center text-red-500">Error loading products.</div>
      ) : (
        <>
          <ProductGrid products={data?.data || []} />
          <Pagination 
            currentPage={page} 
            totalPages={data?.totalPages || 1} 
            onPageChange={handlePageChange} 
          />
        </>
      )}
    </div>
  );
};

