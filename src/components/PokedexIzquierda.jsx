export const PokedexIzquierda = ({
    srcImg
}) => {

    return (<>

        <section
            className="
      relative z-10
      w-full max-w-sm sm:max-w-md md:max-w-lg
      lg:min-h-[90vh]
      mx-0
      my-0
      bg-red-500 rounded-xl
      border-4 border-black
    "
        >
            <section className="flex items-center p-3 gap-4 border-4 border-black rounded-lg">
                <section className="rounded-full bg-blue-500 h-8 sm:h-10 md:h-12 aspect-square border-white border-4" />

                <section className="flex gap-2 sm:gap-4">
                    <section className="rounded-full bg-red-900 h-3 sm:h-4 md:h-5 aspect-square" />
                    <section className="rounded-full bg-yellow-500 h-3 sm:h-4 md:h-5 aspect-square" />
                    <section className="rounded-full bg-green-500 h-3 sm:h-4 md:h-5 aspect-square" />
                </section>
            </section>

            {/* cuerpo */}
            <section className="flex flex-col items-center justify-center py-4 border-4 border-black">
                {/* pantalla */}
                <section className="bg-white rounded-lg aspect-square w-56 sm:w-64 md:w-72 flex flex-col items-center">
                    {/* luces */}
                    <section className="flex gap-3 py-3">
                        <section className="h-2 w-2 sm:h-3 sm:w-3 bg-red-700 rounded-full border-2 border-black" />
                        <section className="h-2 w-2 sm:h-3 sm:w-3 bg-red-700 rounded-full border-2 border-black" />
                    </section>

                    {/* imagen */}
                    <section className="bg-blue-950 rounded aspect-square w-44 sm:w-52 md:w-60 overflow-hidden">
                        <img
                            className="object-cover w-full h-full"
                            src={srcImg}
                            alt="aqui debe de ir el pokemon"
                        />
                    </section>

                    {/* botón */}
                    <section className="flex justify-end w-full p-3">
                        <section className="rounded-full bg-red-500 h-4 sm:h-5 aspect-square" />
                    </section>
                </section>

                {/* controles */}
                <section className="flex justify-between items-center gap-4 py-6 w-full px-10">
                    {/* stick */}
                    <section className="rounded-full bg-gray-900 h-10 sm:h-12 md:h-14 aspect-square border-2 border-black relative -top-2" />

                    {/* botones */}
                    <section>
                        <section className="flex gap-2 mb-3">
                            <section className="bg-red-600 h-2 w-12 sm:w-14 rounded border border-black" />
                            <section className="bg-blue-600 h-2 w-12 sm:w-14 rounded border border-black" />
                        </section>
                        <section className="bg-green-500 w-24 sm:w-28 h-10 border-2 border-black" />
                    </section>

                    {/* cruz */}
                    <div className="grid grid-cols-3 grid-rows-3 w-16 sm:w-20 aspect-square">
                        <div />
                        <div className="bg-gray-900" />
                        <div />
                        <div className="bg-gray-900" />
                        <div className="bg-gray-900" />
                        <div className="bg-gray-900" />
                        <div />
                        <div className="bg-gray-900" />
                        <div />
                    </div>
                </section>
            </section>
        </section>
    </>

    )
}