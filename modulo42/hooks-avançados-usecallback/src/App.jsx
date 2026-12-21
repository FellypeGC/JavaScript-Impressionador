import { useState } from 'react'

function App() {
  const [horaAtual, setHoraAtual] = useState("");

  return (
    <div>
      {horaAtual}
    </div>
  )
}

export default App
