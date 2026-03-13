import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

export const PokeDetail = () => {

    const navigate = useNavigate();
    const { id } = useParams();

    const [pokemon, setPokemon] = useState();

    const getPokemon = async () => {
        try {
            const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
            const data = await res.json();
            setPokemon(data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getPokemon();
    }, [id]);

    if (!pokemon) return <h2>Cargando...</h2>;

    return (
        <>
            <h1>Detalle</h1>

            <button onClick={() => navigate(-1)}>Volver</button>

            <h2>Nombre: {pokemon.name}</h2>
            <p>Altura: {pokemon.height}</p>
            <p>Peso: {pokemon.weight}</p>
            <img src={pokemon.sprites.front_default} />
        </>
    );
};