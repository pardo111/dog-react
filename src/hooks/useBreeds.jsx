import axios from "axios"
ix  mport { useState, useCallback } from "react";


export const useBreeds = () => {
    //state
    const [imgDog, setImgDog] = useState("");
    const [breeds, setBreeds] = useState([]);

    //
    const fetchBreeds = useCallback(async () => {
        const res = await axios.get("https://dog.ceo/api/breeds/list/all");
        const razas = res.data.message;
        const arr = [];
        for (const raza in razas) {
            if (razas[raza].length > 0) {
                Object.values(razas[raza]).map(subraza => arr.push({
                    raza: raza,
                    subraza: subraza
                }))


            }
            else
                arr.push({
                    raza: raza
                })
            setBreeds(arr);
        }
    });

    const fetchImgDog = useCallback(async (razaurl) => {
        const res = await axios.get(`https://dog.ceo/api/breed/${razaurl}/images/random`);
        const data = res.data.message;
        setImgDog(data);
    });

    return { imgDog, breeds, fetchImgDog, fetchBreeds }
}