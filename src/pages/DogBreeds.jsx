import {  useEffect } from "react";
import { useBreeds } from "../hooks/useBreeds";

export const DogBreeds = () => {
    
    const {breeds, fetchBreeds }=useBreeds();
    useEffect(()=>{
        fetchBreeds();
    },[]);

    return (<>
        {
        Object.keys(breeds).length === 0 ? (
            <h1>Cargando razas...</h1>
        ) : (
            <ul >
                {
                    breeds.map(raza=>
                        <li>{raza.raza} {raza.subraza&&raza.subraza}</li>
                    )
                }
            </ul>)
        }
    </>);
}