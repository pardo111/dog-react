export const PokePagAnt = ({
    currentPage,
    offset,
    click
}) => {

    return (<>

        {
            offset == 0 ?
                //      si es la primera pagina renderiza
                <>
                    <button
                        disabled={true}
                        key={currentPage}
                        className='bg-cyan-700 text-white  px-4 rounded   border border-black '>
                        {currentPage}
                    </button>
                </>
                :
                <>
                    {/* sino renderizara: */}

                    <button
                        key={"anterior"}
                        onClick={() => click(currentPage - 1)}
                        className='py-2 bg-blue-700 text-white  px-4 rounded hover:scale-105 active:scale-95 transition duration-200 hover:bg-blue-800 border cursor-pointer border-black '>
                        anterior
                    </button>
                    <button
                        key={1}
                        onClick={() => click(0)}
                        className='py-2 bg-blue-700 text-white  px-4 rounded hover:scale-105 active:scale-95 transition duration-200 hover:bg-blue-800 border cursor-pointer border-black '>
                        1
                    </button>
                    {
                        //creando los botones de paginas anteriores a la currente
                        Array.from({ length: 2 }).map((a, indice) => {
                            const valorPag = currentPage - 2 + indice;
                            if (1 < valorPag)
                                return <button
                                    key={valorPag}
                                    onClick={() => click(valorPag)}
                                    className='py-2 bg-blue-700 text-white  px-4 rounded hover:scale-105 active:scale-95 transition duration-200 hover:bg-blue-800 border cursor-pointer border-black '>
                                    {valorPag}
                                </button>

                        })
                    }
                </>}
    </>
    );
}