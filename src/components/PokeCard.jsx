import notFound from '../assets/noFoundImg.webp';

import { useCapturados } from '../store/useCapturados';

export const PokeCard = ({ name, imagen, id, loading }) => {

    const capturar = useCapturados(state => state.capturar);
    const eliminar = useCapturados(state => state.eliminar);
    const disable = useCapturados(state => state.estaCapturado(id));


    const gradientSets = [
        // 1. Cielo amanecer (fade a transparente)
        "bg-gradient-to-br from-transparent via-[#a8cbd1] via-[#dbe9f4] to-transparent",

        // 2. Lavanda azul
        "bg-gradient-to-br from-[#8fa8c8] via-[#b3c7e6]/90 to-transparent",

        // 3. Pastel difuso
        "bg-gradient-to-b from-[#dee9f7] via-[#ffeefc]/80 to-transparent",

        // 4. Púrpura suave (más dramático)
        "bg-gradient-to-br from-transparent via-[#8f7aed] via-[#4b6cb7]/85 to-transparent",

        // 5. Bruma horizonte
        "bg-gradient-to-br from-[#e0eafc] via-[#cfdef3]/90 to-transparent"
    ];


    const getRandomGradient = () => {
        const index = Math.floor(Math.random() * gradientSets.length);
        return gradientSets[index];
    };

    if (loading)
        return (<section
            className="rounded-xl 
                            group 
                            h-100 
                            min-w-[30vw] 
                            w-[20vw]
                            hover:scale-105 
                            transition duration-200 
                            bg-blue-950 
                            text-white 
                            font-extrabold
                            border-2
                            flex
                            flex-col 
                            items-center
                            justify-between
                            pb-8
                            mx-2
                            border-black"

        >
            <span className="loader"></span>
        </section>)


    return (<>
        <section
            className={
                !disable ? `
        rounded-xl
        group
        w-[90vw] sm:w-[45vw] md:w-[30vw] lg:w-[22vw]
        max-w-sm
        min-h-[420px]
        hover:scale-105
        transition duration-200
        bg-blue-950
        text-white
        font-extrabold
        border-2
        flex
        flex-col
        items-center
        justify-between
        pb-8
        mx-2
        border-black
      `
                    : `
        rounded-xl
        group
        w-[90vw] sm:w-[45vw] md:w-[30vw] lg:w-[22vw]
        max-w-sm
        min-h-[420px]
        hover:scale-105
        transition duration-200
        bg-amber-500
        text-white
        font-extrabold
        border-2
        flex
        flex-col
        items-center
        justify-between
        pb-8
        mx-2
        border-black
      `
            }

        >
            <section
                className={
                    !disable ?
                        `${getRandomGradient()}  rounded-2xl min-h-[80%] flex items-center justify-center overflow-hidden`
                        :
                        `rounded-2xl min-h-[80%] flex items-center justify-center overflow-hidden bg-radial from-[#eef1f4]
via-[#e3edf5]/70
to-[#00deee]`

                }

            >
                <img
                    className="
    max-h-[220px]
    sm:max-h-[260px]
    md:max-h-[300px]
    object-contain
    group-hover:scale-115
    transition duration-200
  "                    src={imagen ? imagen : notFound}
                    alt="" />
            </section>
            <h1
                className="text-xl text-center">{name && name}<br />{id && id}</h1>
            <button
                onClick={() => {
                    if (disable) {
                        eliminar(id);
                    } else {
                        capturar({ name, id, imagen });
                    }
                }
                }
                className={!disable ?
                    'bg-green-600 py-2 w-[90%] rounded-lg hover:scale-110 transition duration-200 active:scale-95 hover:bg-green-700 active:bg-green-600'
                    :
                    'bg-blue-600 py-2 w-[90%] rounded-lg hover:scale-110 transition duration-200 active:scale-95 hover:bg-blue-700 active:bg-blue-600'
                }>
                {disable ? "eliminar" : "capturar"}
            </button>


        </section>
    </>);
}