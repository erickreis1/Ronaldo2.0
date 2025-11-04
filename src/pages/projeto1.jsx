import React from 'react';

function Projeto1() {

  const [cliquer, setCliquer] = useState(0);
  const [numero, setNumero] = useState(0);
  return (
    <div>
      <h2>clique no chinelo</h2>
      <h3>cliquer{cliquer}</h3>

      <button>adicionar</button> 
    </div>
  );
}

export default Projeto1;
