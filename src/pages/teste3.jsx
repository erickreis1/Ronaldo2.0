import React from 'react';

function Teste3(){

  //function calcular() {}

  let num1 = 0;
  let num2 = 0;
  let resultado = 0;

  const calcular = () => {
    num1 = parseFloat(document.getElementById('num1').value);
    num2 = parseFloat(document.getElementById('num2').value);
    resultado = num1 + num2;

    document.getElementById('resultado').textContent = `${num1} + ${num2} = ${resultado}`;
  };
  return(
    <div>
      <input type="number" id="num1"/>
      <input type="number" id="num2"/><br/>
      <button onClick={calcular}>Calcular</button>
      <p id="resultado"/>
    </div>
  );
}

export default Teste3;