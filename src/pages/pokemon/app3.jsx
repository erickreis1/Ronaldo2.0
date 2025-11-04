import React, { useEffect, useState } from 'react';

function P_App3() {
  class Pokemon {
    constructor(id, nome, tipos, peso, atks, sprites, cry) {
      this.id = id;
      this.nome = nome;
      this.tipos = tipos;
      this.peso = peso;
      this.atks = atks;
      this.sprites = sprites;
      this.cry = cry;
    }
    tocarSom() {
      const audio = new Audio(this.cry);
      audio.volume = 0.4;
      audio.play();
    }
  }

  const [idPesquisa, setIdPesquisa] = useState(0);
  const [idGerado, setIdGerado] = useState();
  const [pokemon, setPokemon] = useState(
    new Pokemon(0, '', ['', ''], '', ['', '', '', ''], ['', ''], '')
  );

  const gerarPokemon = () => {
    let id = Math.floor(Math.random() * 1025) + 1;
    setIdGerado(id);
  };

  const pesquisarPokemon = () => {
    let id = Math.floor(idPesquisa);
    setIdGerado(id);
  };
  useEffect(() => {
    gerarPokemon();
  }, []);

  useEffect(() => {
    const api = `https://pokeapi.co/api/v2/pokemon/${idGerado}`;

    fetch(api)
      .then((res) => res.json())
      .then((data) => {
        const tipos = [data.types[0].type.name, data.types[1].type.name || ''];
        const atks = [
          data.moves[0]?.move.name || '',
          data.moves[1]?.move.name || '',
          data.moves[2]?.move.name || '',
          data.moves[3]?.move.name || '',
        ];
        const sprs = [data.sprites.front_default, data.sprites.front_shiny];

        <button>gererar </button>;

        setPokemon(
          new Pokemon(
            data.id,
            data.name,
            tipos,
            data.weight / 10,
            atks,
            sprs,
            data.cries.latest
          )
        );
      });
  }, [idGerado]);

  return (
    <div className="container mt-4">
      <div className="card text-center">
        <div className="card-header bg-danger text-white">
          <h2 className="mb-0">Pokédex</h2>
        </div>
        <div className="card-body">
          <h5 className="card-title">ID: {pokemon.id}</h5>
          <p>
            Pokémon:{' '}
            <span className="text-primary text-capitalize">{pokemon.nome}</span>
          </p>
          <p>
            Tipo:{' '}
            <span className="badge bg-warning text-dark text-capitalize mx-1">
              {pokemon.tipos[0]}
            </span>
            <span className="badge bg-warning text-dark text-capitalize mx-1">
              {pokemon.tipos[1]}
            </span>
          </p>

          <div className="mb-3">
            <img
              src={pokemon.sprites[0]}
              alt="sprite normal"
              height="120"
              className="mx-2"
            />
            <img
              src={pokemon.sprites[1]}
              alt="sprite shiny"
              height="120"
              className="mx-2"
            />
          </div>

          <h5>Peso</h5>
          <li className="list-group-item text-capitalize">{pokemon.peso} Kg</li>

          <h5>Movimentos</h5>
          <ul className="list-group mb-3">
            <li className="list-group-item text-capitalize">
              {pokemon.atks[0]}
            </li>
            <li className="list-group-item text-capitalize">
              {pokemon.atks[1]}
            </li>
            <li className="list-group-item text-capitalize">
              {pokemon.atks[2]}
            </li>
            <li className="list-group-item text-capitalize">
              {pokemon.atks[3]}
            </li>
          </ul>

          <button
            className="btn btn-warning w-100 fw-bold"
            onClick={() => pokemon.tocarSom()}
          >
            🔊 Reproduzir Som
          </button>

          <button
            onClick={() => gerarPokemon()}
            className="btn btn-warning w-100 fw-bold"
          >
            ♻️ Gerar Pokemon{' '}
          </button>
          
          <button
            className="btn btn-warning w-100 fw-bold"
            onClick={pesquisarPokemon}
          >
            🔎Gerar Pesquisa
          </button>
          <input
            className="btn btn-warning w-100 fw-bold"
            type="number"
            onChange={(e) => setIdPesquisa(Number(e.target.value))}
          />
        </div>
      </div>
    </div>
  );
}

export default P_App3;
