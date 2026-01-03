
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { RandomDog } from './pages/RandomDog.jsx'
import { DogBreeds } from './pages/DogBreeds.jsx'
import { Home } from './pages/Home.jsx'
import { Pokemon } from './pages/Pokemon.jsx'
import { PokemonsGallery } from './pages/PokemonsGallery.jsx'
import { GetDog } from './pages/GetDog.jsx'
import AOS from 'aos';
import { useEffect } from 'react'

export const App = () => {

    useEffect(() => {
        AOS.init({
            duration: 800,
            once: true,
            easing: "ease-out-cubic",
        });
    }, []);

    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path="/random" element={<RandomDog />} />
                    <Route path="/breeds" element={<DogBreeds />} />
                    <Route path="/" element={<Home />} />
                    <Route path="/pokegal" element={<PokemonsGallery />} />
                    <Route path="/pokemon" element={<Pokemon />} />
                    <Route path="/getdog" element={<GetDog />} />
                </Routes>
            </BrowserRouter>
        </>
    )
}