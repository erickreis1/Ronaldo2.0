import React from "react"
import { useEffect, useState } from 'react';

function P_App1(){
  const [nome, setNome] = useState("");
  const [id, setId] = useState(0);
  const [tipo, setTipo] = useState("");

const [atks, setAtks] = useState(["","","",""]);

const [sprite,setSprite] = useState(["",""]);
const [cry,setCry] = useState("");

const tocarSom = () => {
  const audio = new Audio(cry);
  audio.volume = 0.4;
  audio.play();
}

  useEffect(()=>{
    const api = 'https://pokeapi.co/api/v2/pokemon/9';

    fetch(api)
    .then((res) => res.json())
    .then((data) => {
      setNome(data.name);
      setId(data.id);
      setTipo(data.types[0].type.name);
      setCry(data.cries.latest);

      setAtks([
        data.moves[0].move.name,
        data.moves[1].move.name,
        data.moves[2].move.name,
        data.moves[3].move.name,
        data.moves[4].move.name
      ]);

      setSprite([
        data.sprites.front_default,
        data.sprites.front_shiny
      ]);
    });
    tocarSom()

  },[]);

  return(
    <div>
      <h1>Pokedex inicio</h1>
      <h2>ID: {id}</h2>
      <h3>Pokémon: {nome}</h3><h3>Tipo: {tipo}</h3>
      <img src={sprite[0]} height= "250"/><img src={sprite[1]} height= "250"/>
      <h3>Move 1: {atks[0]}<br/>Move 2: {atks[1]}<br/>Move 3: {atks[2]}<br/>Move 4: {atks[3]}</h3>
      <button onClick={tocarSom}>Som</button>
    </div>
  )
} 

export default P_App1;