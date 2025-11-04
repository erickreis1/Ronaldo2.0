import React from 'react';
import { useState } from 'react';

function Teste4(){
  
  const [numero,setNumero] = useState(0);
  const [contador, setContador] = useState(0);
  const [imagem,setImagem] = useState('https://pittol.vtexassets.com/arquivos/ids/379700/3283530-1.jpg?v=638854405878600000');
  
  return(
    <div>
      <h2>Usando o useState</h2>
      <p>Numero: {numero}</p>
      <button onClick={() => setNumero(100)}>Mudar para 100</button>
      <h3>contador</h3>
      <p>Contador: {contador}</p>
      <button onClick={() => setContador(contador+1)}>+</button>
      <button onClick={() => setContador(contador-1)}>-</button>
      <button onClick={() => setContador(0)}>C</button>
      <h3>State de imagem</h3>
      <img src={imagem} alt="" width="25%"/><br/>
      <button onClick={() => setImagem('https://pittol.vtexassets.com/arquivos/ids/377870/3283032-3.jpg?v=638636611699270000')}>troca imagem</button>
    </div>
  );
}

export default Teste4;