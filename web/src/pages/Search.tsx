import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { Loader } from '../components/shared';

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) return;
    
    setLoading(true);
    fetch('http://localhost:8082/api/product/search-product', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ search: query, limit: 20, page: 1 })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) {
          const formatted = data.data.map((p: any) => ({
            name: p.name,
            image_url: p.image && p.image.length > 0 ? p.image[0] : 'https://via.placeholder.com/150',
            price: p.price,
            mrp: p.price + (p.discount || 0),
            unit: p.unit,
            product_id: p._id,
            inventory: p.stock
          }));
          setResults(formatted);
        } else {
          setResults([]);
        }
      })
      .catch(err => {
        console.error(err);
        setResults([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [query]);

  return (
    <div className="_container py-8 min-h-[60vh]">
      <h2 className="text-2xl font-bold mb-6">
        Search Results for "{query}"
      </h2>
      
      {loading ? (
        <Loader />
      ) : results.length > 0 ? (
        <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
          {results.map((product, i) => (
            <ProductCard key={i} data={product} />
          ))}
        </div>
      ) : (
        <div className="text-center text-gray-500 py-12">
          No products found matching your search.
        </div>
      )}
    </div>
  );
};

export default Search;
