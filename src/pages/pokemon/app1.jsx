import React, { useEffect, useState } from "react";

function P_App1() {
  const [nome, setNome] = useState("");
  const [id, setId] = useState(0);
  const [tipos, setTipos] = useState(["", ""]);
  const [atks, setAtks] = useState(["", "", "", ""]);
  const [sprites, setSprites] = useState(["", ""]);
  const [cry, setCry] = useState("");

  const tocarSom = () => {
    const audio = new Audio(cry);
    audio.volume = 0.4;
    audio.play();
  };

  useEffect(() => {
    const api = "https://pokeapi.co/api/v2/pokemon/1";

    fetch(api)
      .then((res) => res.json())
      .then((data) => {
        setNome(data.name);
        setId(data.id);

        setTipos([
          data.types[0]?.type.name || "",
          data.types[1]?.type.name || "",
        ]);

        setAtks([
          data.moves[0]?.move.name || "",
          data.moves[1]?.move.name || "",
          data.moves[2]?.move.name || "",
          data.moves[3]?.move.name || "",
        ]);

        setSprites([
          data.sprites.front_default || "",
          data.sprites.front_shiny || "",
        ]);

        setCry(data.cries.latest || "");
      });
  }, []);

  return (
    <div className="container mt-4">
      <div className="card text-center">
        <div className="card-header bg-danger text-white">
          <h2 className="mb-0">Pokédex</h2>
        </div>
        <div className="card-body">
          <h5 className="card-title">ID: {id}</h5>
          <p>
            Pokémon:{" "}
            <span className="text-primary text-capitalize">{nome}</span>
          </p>
          <p>
            Tipo:{" "}
            <span className="badge bg-warning text-dark text-capitalize mx-1">
              {tipos[0]}
            </span>
            <span className="badge bg-warning text-dark text-capitalize mx-1">
              {tipos[1]}
            </span>
          </p>

          <div className="mb-3">
            <img
              src={sprites[0]}
              alt="sprite normal"
              height="120"
              className="mx-2"
            />
            <img
              src={sprites[1]}
              alt="sprite shiny"
              height="120"
              className="mx-2"
            />
          </div>

          <h5>Movimentos</h5>
          <ul className="list-group mb-3">
            <li className="list-group-item text-capitalize">{atks[0]}</li>
            <li className="list-group-item text-capitalize">{atks[1]}</li>
            <li className="list-group-item text-capitalize">{atks[2]}</li>
            <li className="list-group-item text-capitalize">{atks[3]}</li>
          </ul>

          <button className="btn btn-warning w-100 fw-bold" onClick={tocarSom}>
            🔊 Reproduzir Som
          </button>
        </div>
      </div>
    </div>
  );
}

export default P_App1;
