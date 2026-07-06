import "./App.css";
import ProductForm from "./components/ProductForm/ProductForm";
import ProductList from "./components/ProductList/ProductList";

function App() {
  return (
    <div className="container">
      <h1>Каталог товаров</h1>

      <ProductForm />
      <ProductList />
    </div>
  );
}

export default App;