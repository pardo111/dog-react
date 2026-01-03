import { useEffect } from 'react';
import { useBreeds } from '../hooks/useBreeds.jsx';
 
export const GetDog = () => {

    const {breeds, imgDog, fetchImgDog, fetchBreeds}= useBreeds();
    useEffect(() => {
        fetchBreeds();
    }, []);

    return (<>
        <h1>get mDog by breed</h1>
        <label htmlFor="razas">razas</label>
        <select name="razas" id="" onChange={e=>{fetchImgDog(e.target.value)}}>

           {breeds.map((item, index) => (
          <option
            key={index}
            value={item.subraza ? `${item.raza}/${item.subraza}` : item.raza}
          >
            {item.subraza
              ? `${item.raza} (${item.subraza})`
              : item.raza}
          </option>
        ))}
        </select>

        <img src={imgDog||null} alt="" />
    </>);
}