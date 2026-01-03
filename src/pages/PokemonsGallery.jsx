import { PokeCard } from '../components/PokeCard.jsx';
import { useCallback, useEffect, useState } from "react";
import { usePokemon } from '../hooks/usePokemons.jsx';
import { useSearchParams } from 'react-router-dom';
import { PokePagAnt } from '../components/PokePagAnt.jsx';
import { PokePagSig } from '../components/PokePagSig.jsx';
import { useCapturados } from '../store/useCapturados.js';
import imagen from '../assets/vacio.jpeg';

export const PokemonsGallery = () => {

    const { pokemons, getPokemons, page, setPage, loading } = usePokemon();
    const [searchParams, setSearchParams] = useSearchParams();
    const [verEquipo, setVerEquipo] = useState(false);
    const capturados = useCapturados(state => state.capturados);

    const click = useCallback((pag) => {
        const safePage = pag > 0 ? pag : 1;
        setSearchParams({ page: safePage });
    }, [setSearchParams]);

    useEffect(() => {
        const controller = new AbortController();

        const currentPage = Number(searchParams.get("page")) || 1;
        const offset = (currentPage - 1) * 20;

        setPage(state => ({
            ...state,
            currentPage,
            offset
        }));

        getPokemons(offset, controller.signal);
        console.log("hace peticion")

        return () => {
            controller.abort();
        }
    }, [searchParams, setPage]);


    return (<>
        {/* mascara del fondo */}
        <div
            className="
      fixed inset-0 -z-10
      bg-linear-to-br from-[#8926be] via-[#4b6cb7] to-[#a0028d]
    "


        />
        <main >
            <section className=' flex p-6 space-y-8  flex-col items-center justify-center py-20  z-1 relative   '>

                <button
                    onClick={() => {
                        setVerEquipo(!verEquipo);
                    }}
                    className='py-2 bg-blue-700 text-white  px-4 rounded hover:scale-105 active:scale-95 transition duration-200 hover:bg-blue-800 border cursor-pointer border-black '>
                    {verEquipo ? "ver pokemons" : "ver Equipo"}
                </button>
                {/* {botones} */}
                {!verEquipo &&
                    <section className='flex gap-4  min-w-[50vw]   sm:px-30 justify-around py-4'>
                        <PokePagAnt
                            click={click}
                            offset={page.offset}
                            currentPage={page.currentPage}
                        />
                        {/* pagina actual */}
                        {
                            page.currentPage != 1 ?
                                <button disabled className='bg-cyan-700 text-white  px-4 rounded   border border-black '>
                                    {page.currentPage}
                                </button>
                                : null

                        }
                        <PokePagSig
                            currentPage={page.currentPage}
                            totalPages={page.totalPages}
                            click={click}
                        />

                    </section>
                }
            </section>
            <section className=' flex gap-6 p-6 space-y-8  flex-wrap items-center justify-center py-1  z-1 relative   '>

                {
                    !verEquipo ?
                        pokemons.map(pokemon =>
                            <PokeCard
                                key={pokemon.id}
                                loading={loading}
                                {...pokemon}
                            />
                        ) : (
                            capturados.length > 0 ?
                                capturados.map(pokemon =>
                                    <PokeCard
                                        key={pokemon.id}
                                        loading={loading}
                                        {...pokemon}
                                    />)
                                :
                                <img src={imagen} alt="" />
                        )

                }
            </section>
        </main>
    </>);

}