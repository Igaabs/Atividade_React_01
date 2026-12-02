import "./bootstrap.min.css";
import "./style.css";
import Cabecalho from "./components/Cabecalho.jsx";
import CartaoPerfil from "./components/CartaoPerfil.jsx";
import Rodape from "./components/Rodape.jsx";

function App() {
  return (
    <>
      <Cabecalho />
      <CartaoPerfil />
      <Rodape />
    </>
  );
}

export default App;