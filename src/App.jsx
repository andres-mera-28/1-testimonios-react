import "./App.css";
import Testimonio from "./componentes/Testimonio";
import testimonios from "./data/testimonios";

function App() {
  return (
    <div className="App">
      <div className="contenedor-principal">
        <h1>Esto es lo que dicen nuestros alumnos sobre freeCodeCamp:</h1>
        {testimonios.map((testimonio) => (
          <Testimonio key={testimonio.id} {...testimonio} />
        ))}
      </div>
    </div>
  );
}

export default App;
