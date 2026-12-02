import { useState } from "react";

function Cabecalho() {
  //seguindo guarda se o botão já foi clicado
  const [seguindo, setSeguindo] = useState(false);

  function seguir() {
    setSeguindo(true);
    alert("Obrigado por seguir meu portifólio!");
  }

  return (
    <header className="cabecalho">
      <div className="container py-4">
        <h1>Gabriel Piauilino</h1>
        <h3>Estudante/ Desenvolvedor Web/ Artista</h3>
        <p className="mt-3">
          "Vivemos de arte para não morrer da verdade"
          <br />
          -Nietzsche
        </p>
        <button className="btn btn-seguir mt-2" onClick={seguir}>
          {seguindo ? "Seguindo" : "Seguir"}
        </button>
      </div>

      <nav className="navbar navbar-expand-md menu-nav">
        <div className="container justify-content-center">
          <a className="nav-link mx-3" href="#sobre">
            Sobre
          </a>
          <a className="nav-link mx-3" href="#projeto">
            Projetos
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Cabecalho;