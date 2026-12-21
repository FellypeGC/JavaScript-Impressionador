import { useCallback, useEffect, useState } from 'react'

function App() {
  const [horaAtual, setHoraAtual] = useState(() => {
    const agora = new Date().toLocaleTimeString();
    return agora;
  });
  const atualizarHora = useCallback(() => {
    const novaHora = new Date().toLocaleTimeString();
    setHoraAtual(novaHora);
  }, []);

  useEffect(() => {
    const intervalo = setInterval(atualizarHora, 1000);

    return () => clearInterval(intervalo);
  }, [atualizarHora]);

  return (
    <div style={{ textAlign: "center", fontSize: "3rem", marginTop: "2rem" }}>
      {horaAtual}
    </div>
  )
}

export default App
