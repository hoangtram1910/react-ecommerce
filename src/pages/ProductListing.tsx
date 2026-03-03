import { useEffect, useState } from "react";
import { searchProducts } from "../api/productApi";
import type { Product } from "../types/product";
import { useDebounce } from "../hooks/useDebounce";
import ProductCard from "../components/ProductCard";
import "./productListing.css"

interface Props {
  query: string;
}

export default function ProductListing({ query }: Props) {
  
  const debouncedQuery = useDebounce(query, 500);

  const [products, setProducts] = useState<Product[]>([]);
  const [skip, setSkip] = useState(0);
  const [total, setTotal] = useState(0);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProducts(true);
  }, [debouncedQuery]);

  console.log("query prop:", query);
  console.log("debouncedQuery:", debouncedQuery);

  const loadProducts = async (reset = false) => {
  try {
    setLoading(true);
    setError(null);

    const limit = reset ? 6 : 10;
    const currentSkip = reset ? 0 : skip;

    const data = await searchProducts(
      debouncedQuery,
      limit,
      currentSkip
    );

    if (reset) {
      setProducts(data.products);
      setSkip(6); // vì lần đầu load 6
    } else {
      setProducts((prev) => [...prev, ...data.products]);
      setSkip((prev) => prev + 10);
    }

    setTotal(data.total);
  } catch (err: any) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

  const hasMore = products.length < total;

  return (
    <div className="page">
      

      {error && <p className="error">{error}</p>}

      <div className="grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {loading && <p>Loading...</p>}

      {hasMore && !loading && (
        <button className="loadMore" onClick={() => loadProducts()}>
          Load More
        </button>
      )}
    </div>
  );
}