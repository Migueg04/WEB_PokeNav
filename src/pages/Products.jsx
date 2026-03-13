import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const Pokes = () => {

  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const getPokes = async () => {
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=20`);
      const pokes = await res.json();
      setData(pokes.results);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getPokes();
  }, []);

  return (
    <>
      <h1>Pokemones</h1>

      {data.map((poke, index) => (
        <li key={index}>
          <h2>{poke.name}</h2>
          <button onClick={() => navigate(`/pokemon/${index + 1}`)}> Ver </button>

        </li>
      ))}
    </>
  );
};