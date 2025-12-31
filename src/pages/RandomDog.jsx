import { Random } from "../components/Random";
import { useEffect, useState } from "react"


export const RandomDog = () => {


    const [dog, setDog] = useState("");
    const [loading, setLoading] = useState(true);


    const getRandomDog = () => {
        setLoading(true);
        console.log("click");
        setTimeout(() => {
            fetch("https://dog.ceo/api/breeds/image/random")
                .then((response) => response.json())
                .then(data => {
                    setDog(data.message);
                    setLoading(false);
                });
        }, 1000);
    }
    useEffect(() => {
        getRandomDog();
    }, []);



    return (<main
        className="min-h-screen min-w-screen max-w-screen flex flex-col flex-wrap items-center justify-around bg-blue-300 text-white gap-4 p-2 m-0 " >
        <h1 className="
            fixed top-8 text-4xl font-bold
            ">Perrillos Random </h1>
        <section className=" min-with-screen flex-col gap-4 flex items-center justify-center">
            <Random
                loading={loading}
                dog={dog} />
        </section>
        <section className="
        fixed bottom-8
        ">
            <button 
            disabled={loading}
            className="
            bg-green-500 hover:bg-blue-600 p-3 rounded text-white font-bold hover:scale-102 transition duration-200   
            active:scale-95 disabled:opacity-50
            "
                onClick={getRandomDog}

            >
                Obtener otro perro random
            </button>
        </section>
    </main>);
}