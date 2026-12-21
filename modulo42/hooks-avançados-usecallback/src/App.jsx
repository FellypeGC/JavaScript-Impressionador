import { useCallback, useEffect, useState } from 'react'

function App() {
  const [horaAtual, setHoraAtual] = useState("00:00:00");
  const atualizarHora = useCallback(() => {
    const novaHora = "00:00:01";
    setHoraAtual(novaHora);
  }, []);

  useEffect(() => {
    atualizarHora();
  }, [atualizarHora]);

  return (
    <div style={{ textAlign: "center", fontSize: "3rem", marginTop: "2rem" }}>
      {horaAtual}
    </div>
  )
}

export default App
