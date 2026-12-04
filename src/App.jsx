import { useState } from 'react';
import Cabecalho from './meusite/cabecalho';
import CartaoPerfil from './meusite/cartaoPerfil';
import Rodape from './meusite/rodape';
import './meusite/estilo.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
<Cabecalho/>
<CartaoPerfil/>
<Rodape/>
          </>
  )
}

export default App
