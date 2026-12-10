import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [universidades, setUniversidades] = useState([]);  
  const [busqueda, setBusqueda] = useState('');             
  const [cargando, setCargando] = useState(true);         
  const [error, setError] = useState(null);              

  useEffect(() => {
    const obtenerUniversidades = async () => {
      try {
        setCargando(true);
        setError(null);

        const respuesta = await axios.get('/api/search?country=Peru');

        setUniversidades(respuesta.data);
      } catch (err) {
        setError('No se pudieron cargar las universidades. Intenta de nuevo.');
        console.error(err);
      } finally {
        setCargando(false);
      }
    };

    obtenerUniversidades();
  }, []);

  const universidadesFiltradas = universidades.filter((uni) =>
    uni.name.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="container">
      <h1>🇵🇪 Buscador de Universidades del Perú</h1>

      {}
      <input
        type="text"
        className="buscador"
        placeholder="Buscar universidad..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {}
      {cargando && <p className="cargando">Cargando universidades...</p>}

      {}
      {error && <p className="error">{error}</p>}

      {}
      {!cargando && !error && (
        <>
          <p className="contador">
            Mostrando <strong>{universidadesFiltradas.length}</strong> universidades
          </p>

          <ul className="lista">
            {universidadesFiltradas.map((uni) => (
              <li key={uni.domains[0] || uni.name} className="tarjeta">
                <h3>{uni.name}</h3>
                <p>
                  <strong>Dominio:</strong> {uni.domains[0] || 'No registrado'}
                </p>
                <a
                  href={uni.web_pages[0]}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visitar sitio web
                </a>
              </li>
            ))}
          </ul>

          {universidadesFiltradas.length === 0 && (
            <p className="sin-resultados">
              No se encontraron universidades con ese nombre
            </p>
          )}
        </>
      )}
    </div>
  );
}

export default App;