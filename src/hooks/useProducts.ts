import { useState, useEffect, useCallback, useRef } from 'react';
import { api } from '../services/api';
import type { Product, PaginatedResponse } from '../types/product';

interface UseProductsState {
  products: Product[];
  loading: boolean;
  error: string | null;
  total: number;
  totalPages: number;
  currentPage: number;
  isRetrying: boolean;
  retryCount: number;
}

interface UseProductsOptions {
  page?: number;
  limit?: number;
  category?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  sortBy?: string;
}

const MAX_RETRIES = 3;
const BASE_RETRY_DELAY = 1000; // 1 second

export function useProducts(options: UseProductsOptions = {}) {
  const { page = 1, limit = 12, category, search, minPrice, maxPrice, inStock, sortBy } = options;

  const [state, setState] = useState<UseProductsState>({
    products: [],
    loading: true,
    error: null,
    total: 0,
    totalPages: 1,
    currentPage: page,
    isRetrying: false,
    retryCount: 0,
  });

  const abortControllerRef = useRef<AbortController | null>(null);
  const retryTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fetchWithRetry = useCallback(
    async (attempt: number = 0): Promise<void> => {
      // Cancel any existing retry timeout
      if (retryTimeoutRef.current) {
        clearTimeout(retryTimeoutRef.current);
      }

      setState(prev => ({
        ...prev,
        loading: true,
        isRetrying: attempt > 0,
        retryCount: attempt,
        error: null,
      }));

      try {
        const response: PaginatedResponse<Product> = await api.fetchProducts({
          page,
          limit,
          category: category || undefined,
          search: search || undefined,
          minPrice,
          maxPrice,
          inStock,
          sortBy: sortBy as any,
        });

        setState(prev => ({
          ...prev,
          products: response.data,
          total: response.total,
          totalPages: response.totalPages,
          currentPage: response.page,
          loading: false,
          error: null,
          isRetrying: false,
          retryCount: 0,
        }));
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : 'An unexpected error occurred.';

        if (attempt < MAX_RETRIES) {
          // Exponential backoff: 1s, 2s, 4s
          const delay = BASE_RETRY_DELAY * Math.pow(2, attempt);
          setState(prev => ({
            ...prev,
            loading: true,
            isRetrying: true,
            retryCount: attempt + 1,
            error: null,
          }));

          retryTimeoutRef.current = setTimeout(() => {
            fetchWithRetry(attempt + 1);
          }, delay);
        } else {
          setState(prev => ({
            ...prev,
            loading: false,
            error: errorMessage,
            isRetrying: false,
            retryCount: 0,
          }));
        }
      }
    },
    [page, limit, category, search, minPrice, maxPrice, inStock, sortBy]
  );

  useEffect(() => {
    fetchWithRetry(0);

    return () => {
      // Cleanup
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      if (retryTimeoutRef.current) {
        clearTimeout(retryTimeoutRef.current);
      }
    };
  }, [fetchWithRetry]);

  const retry = useCallback(() => {
    fetchWithRetry(0);
  }, [fetchWithRetry]);

  return { ...state, retry };
}
