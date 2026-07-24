import { useState, useEffect } from 'react';
import { products } from '../data/products';

export default function useProducts(filters = {}) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      let filtered = [...products];

      if (filters.category) {
        filtered = filtered.filter((p) => p.category === filters.category);
      }
      if (filters.brand) {
        filtered = filtered.filter(
          (p) => p.brand.toLowerCase() === filters.brand.toLowerCase()
        );
      }
      if (filters.gender) {
        filtered = filtered.filter(
          (p) => p.gender.toLowerCase() === filters.gender.toLowerCase() || p.gender === 'Unisex'
        );
      }
      if (filters.faceShape) {
        filtered = filtered.filter(
          (p) => p.faceShape === filters.faceShape || p.faceShape === 'any'
        );
      }
      if (filters.tag) {
        filtered = filtered.filter((p) => p.tag === filters.tag);
      }
      if (filters.isFlashSale) {
        filtered = filtered.filter((p) => p.isFlashSale === true);
      }
      if (filters.search) {
        const query = filters.search.toLowerCase();
        filtered = filtered.filter(
          (p) =>
            p.name.toLowerCase().includes(query) ||
            p.brand.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query)
        );
      }

      setData(filtered);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [
    filters.category,
    filters.brand,
    filters.gender,
    filters.faceShape,
    filters.tag,
    filters.isFlashSale,
    filters.search,
  ]);

  return { data, loading };
}
