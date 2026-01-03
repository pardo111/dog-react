import { useState, useCallback } from "react";
import axios from "axios";

export const usePokemon = () => {
    const [pokemons, setPokemons] = useState([]);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState({
        offset: 0,
        totalPages: 0,
        currentPage: 1
    });

    const getPokemons = useCallback(async (pag, signal) => {
        setLoading(true);

        const res = await axios.get(
            `https://pokeapi.co/api/v2/pokemon?limit=20&offset=${pag}`,
            { signal }
        );

        setPage(state => state.totalPages !== 0 ? state : {
            ...state,
            totalPages: Math.ceil(res.data.count / 20)
        });

        const dataPoke = await Promise.all(
            res.data.results.map(async pokemon => {
                const resDetail = await axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemon.name}`);
                const id = resDetail.data.id;

                return {
                    name: pokemon.name,
                    imagen: resDetail.data.sprites.other["official-artwork"].front_default,
                    id,
                };
            })
        );

        setPokemons(dataPoke);
        setLoading(false);
    }, []); // capturados aquí como dependencia
    return { pokemons, getPokemons, page, setPage,  loading };
};
