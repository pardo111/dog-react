import { useState, useEffect } from "react";

export const DogBreeds = () => {
    const [data, setData] = useState({});
    const getBreeds = ()=>{
        fetch("https://dog.ceo/api/breeds/list/all")
            .then(Response=>Response.json())
            .then(data=>{
                setData(data.message);
                console.log(data);
            });
    };

    useEffect(()=>{
        getBreeds();
    },[]);

    return (<>
        {
        Object.keys(data).length === 0 ? (
            <h1>Cargando razas...</h1>
        ) : (
            <ul>
                {Object.keys(data).map(breed => (
                    <li key={breed}>{breed}</li>
                ))}
            </ul>)
        }
    </>);
}