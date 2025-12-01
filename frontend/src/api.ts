import axios from 'axios';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

const api = axios.create({
  baseURL: 'http://localhost:3000/api',
});

// Types
export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  discountPercent: number;
}

export interface CreateProductData {
  name: string;
  price: number;
  category: string;
  description: string;
  discountPercent?: number;
}

// Helper function to calculate final price after discount
export const calculateFinalPrice = (price: number, discountPercent: number): number => {
  return Number((price * (1 - discountPercent / 100)).toFixed(2));
};

export interface GetProductsParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface GetProductsResponse {
  data: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Queries
export const useProducts = (params: GetProductsParams) => {
  return useQuery({
    queryKey: ['products', params],
    queryFn: async () => {
      const { data } = await api.get<GetProductsResponse>('/products', { params });
      return data;
    },
  });
};

export const useProduct = (id: string) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: async () => {
      const { data } = await api.get<Product>(`/products/${id}`);
      return data;
    },
    enabled: !!id,
  });
};

// Mutations
export const useCreateProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (newProduct: CreateProductData) => api.post('/products', newProduct),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
};

export const useUpdateProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateProductData }) =>
      api.put(`/products/${id}`, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['product', id] });
    },
  });
};

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.delete(`/products/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
};

export const useBulkUpdatePrice = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { ids: string[]; discountPercent: number }) =>
      api.put('/products/bulk-update-price', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
};

