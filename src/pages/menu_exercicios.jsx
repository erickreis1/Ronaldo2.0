import React from "react";
import { Outlet, Link } from "react-router-dom";

function MenuExercicios(){
  return(
    <div>
      <nav>
        <Link className="btn btn-dark" to="ex1">Exercicio 1</Link>
        <Link className="btn btn-dark" to="projeto1">cliquer</Link>
      </nav>
      <hr/>
      <Outlet/>
    </div>
  );
}

export default MenuExercicios;