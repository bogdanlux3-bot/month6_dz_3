import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteProduct } from "../../services/productApi";
import "./ProductCard.css";

function ProductCard({ product }) {
  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });

  return (
    <div className="card">
      <h2>{product.title}</h2>

      <p>{product.description}</p>

      <h3>{product.price} сом</h3>

      <button onClick={() => mutate(product.id)}>
        Удалить
      </button>
    </div>
  );
}

export default ProductCard; 