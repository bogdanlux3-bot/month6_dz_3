import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../../services/productApi";
import ProductCard from "../ProductCard/ProductCard";
import "./ProductList.css";

function ProductList() {
  const {
    data: products = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  if (isLoading) {
    return <h2>Загрузка...</h2>;
  }

  if (isError) {
    return <h2>Произошла ошибка.</h2>;
  }

  return (
    <div className="products">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;