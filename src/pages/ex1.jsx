import React from "react";
import { useState } from "react";

function Ex1() {
  
  const [imagem, setImagem] = useState('');
  
  return (
    <div>
     <h1>escolha sua imagem</h1>
     <img src={imagem} alt=""/>
       <button onClick={() => setImagem('')} ></button>
       <button onClick={() => setImagem('')} ></button>
       <button onClick={() => setImagem('')} ></button>
    </div>
  );
}

export default Ex1;
