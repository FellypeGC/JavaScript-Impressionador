import { useCallback, useState } from "react";
import ListaCarrinho from "./components/ListaCarrinho";

function App() {
  const [carrinho, setCarrinho] = useState([
    { id: 1, nome: "Notebook" },
    { id: 2, nome: "Camiseta" },
    { id: 3, nome: "Geladeira" },
  ]);

  const removerItem = useCallback((id) => {
    setCarrinho((prevCarrinho) =>
      prevCarrinho.filter((item) => item.id !== id),
    );
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Carrinho de Compras</h1>

      <ListaCarrinho itens={carrinho} onRemover={removerItem} />
    </div>
  );
}

export default App;
