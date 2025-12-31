import { useState, useEffect } from "react";
import { PokedexIzquierda } from "../components/PokedexIzquierda";
import axios from "axios";

export const Pokemon = () => {

    const [pokemon, setPokemon] = useState({
        nombre: "",
        tipo: "", imagen: ""
    });
    const [input, setInput] = useState("");

    const getPokemon = async (name) => {
        const res = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`)
        const data = res.data;
        setPokemon({
            nombre: data.name,
            tipo: data.types.map(t => t.type.name),
            imagen: data.sprites.other["official-artwork"].front_default
        });
    }


    useEffect(() => {
        getPokemon("pikachu");
    }, []);


    //no pos.. ta cabron, me hice 2h en el intento del diseno, pero 30 min en sacar la info y mandarla XD

    return (<>

        <main
            className="
    relative
    flex flex-col lg:flex-row
    justify-center items-center
    p-4
    min-h-screen
    bg-cover bg-center
    bg-[url('https://www.mustad.com/sites/mustad.com/files/styles/1900x1000_focal/public/images/mustad_turf_278867807.jpg?h=832350b5&itok=lsYI9y9p')]
  "
        >
            {/* overlay oscuro */}
            <div className="absolute inset-0 bg-black/40 z-0" />
            <PokedexIzquierda
                srcImg={pokemon.imagen}
            />
            <section
                className=" bg-red-500
                            w-[55vw]
                            lg:w-0
                            h-5
                           lg:min-h-120 
                           p-2
                           border-8
                           border-black 
                           rounded-lg
                           "
                           
            />
            {/* ================== PANEL DERECHO ================== */}
            <section
                className="
                 z-10
                 flex
                 flex-col
                 gap-4
                text-white 
                font-bold
                 lg:w-[45%]
                max-h-[33vh]
                lg:min-h-[70vh]
                py-15
                bg-red-500
                border-8 border-black
                rounded
                top-5
                px-6
                m-0
                items-center justify-center
                

                "
            >
                <form onSubmit={e => e.preventDefault()} className="flex flex-col items-center gap-4">
                    <input
                        type="text"
                        name="name"
                        className="bg-blue-800 rounded-lg p-4 w-80 focus:border-4 focus:ring-4 focus:ring-green-500  ring-transparent  focus:outline-none border-4 border-transparent transition duration-100"
                        placeholder="pon el nombre del pokemon aqui"
                        onChange={(e) => { setInput(e.target.value.toLowerCase()); console.log(input) }}
                    />
                    <button
                        className="bg-blue-700 py-4 px-12 rounded border border-black hover:bg-blue-800 hover:scale-104 active:scale-95 transition duration-200"
                        onClick={() => getPokemon(input)}
                    >Buscar</button>
                </form>
                <section className="h-full w-80 bg-blue-700 p-4 flex flex-col ">
                    {pokemon.nombre && <h1>Nombre: {pokemon.nombre}</h1>}
                    {pokemon.tipo && <h1>Tipos:</h1>}
                    {
                        pokemon.tipo &&
                        <ul>
                            {pokemon.tipo.map((tipo, index) => (
                                <li key={index}>{tipo}</li>
                            ))}
                        </ul>
                    }
                </section>
            </section>
        </main>

    </>);
}