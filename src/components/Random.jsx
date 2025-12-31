
export const Random = ({
    loading,
    dog
}) => {


    return (<>
        {loading ? (
            <>
                <span className="loader"> </span>
                <h1 className="text-4xl">cargando...</h1>
            </>
        ) : (
            <img src={dog} alt="foto random de perrillo" className="min-w-full" />
        )}

    </>);

};