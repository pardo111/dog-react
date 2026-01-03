export const PokePagSig = ({
    totalPages,
    currentPage,
    click
}) => {
    return (<>

        {
            Array.from({ length: 2 }).map((a, indice) => {
                const valorMax = totalPages;
                const valorPag = currentPage + 1 + indice;
                if (valorMax > valorPag)
                    return <button
                        onClick={() => click(valorPag)}
                        key={valorPag}
                        className='py-2 bg-blue-700 text-white  px-4 rounded hover:scale-105 active:scale-95 transition duration-200 hover:bg-blue-800 border cursor-pointer border-black '>
                        {valorPag}
                    </button>

            })
        }
        {
            // creando el boton de ultima pag
            currentPage < totalPages ?
                <button
                    key={totalPages}
                    onClick={() => click(totalPages)}
                    className='py-2 bg-blue-700 text-white  px-4 rounded hover:scale-105 active:scale-95 transition duration-200 hover:bg-blue-800 border cursor-pointer border-black '>
                    {totalPages}
                </button>
                :
                null

        }
        {
            currentPage < totalPages ?
                <button
                    key={"siguiente"} 
                    onClick={() => click(currentPage + 1)} 
                    className='py-2 bg-blue-700 text-white  px-4 rounded hover:scale-105 active:scale-95 transition duration-200 hover:bg-blue-800 border cursor-pointer border-black '>
                    siguiente
                </button> :
                null

        }
    </>);
}