import React from 'react';
import { useState } from 'react';

function Teste5(){

  const [contador, setContador] = useState(0);
  const [numero, setNumero] = useState(0);
  return(
    <div>
      <h2>contador persinalizado</h2>
      <h3>contador {contador}</h3>
      <p>adicionar numero</p>
      <input type="number" onChange={(e) => setNumero(Number(e.target.value))} />
      <button onClick={() => setContador(contador + numero)}>adicionar</button>

      {contador >= 10000 && <p>chegou/passou de 10k já</p>}
      {contador >= 100000 && <p>chegou/passou de 100k já</p>}
      {contador >= 1000000 && <p>chegou/passou de 1M já</p>}
      {contador >= 10000000 && <p>chegou/passou de 10M já</p>}
      {contador >= 100000000 && <p>chegou/passou de 100M já</p>}
      {contador >= 1000000000 && <p>chegou/passou de 1B parou</p>}
    </div>
  );
}

export default Teste5;