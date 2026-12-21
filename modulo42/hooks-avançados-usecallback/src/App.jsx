import { useState } from 'react'

function App() {
  const [horaAtual, setHoraAtual] = useState("00:00:00");

  return (
    <div style={{ textAlign: "center", fontSize: "3rem", marginTop: "2rem" }}>
      {horaAtual}
    </div>
  )
}

export default App
