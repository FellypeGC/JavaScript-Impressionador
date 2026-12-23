import { useState } from 'react'

function App() {
  const [carrinho, setCarrinho] = useState([
    { id: 1, nome: "Notebook" },
    { id: 2, nome: "Camiseta" },
    { id: 3, nome: "Geladeira" },
  ]);

  return (
    <div>App</div>
  )
}

export default App
