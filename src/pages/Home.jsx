import { useNavigate } from "react-router-dom";

export const Home = () => {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 bg-slate-900 text-white">
      <h1 className="text-3xl font-bold mb-4">
        Home
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-[90%] max-w-md">
        <button
          onClick={() => navigate("/random")}
          className="py-3 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 
         active:scale-95 transition duration-200 font-semibold"
        >
          Random
        </button>

        <button
          onClick={() => navigate("/breeds")}
          className="py-3 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 
         active:scale-95 transition duration-200 font-semibold"
        >
          Breeds
        </button>

        <button
          onClick={() => navigate("/pokegal")}
          className="py-3 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 
         active:scale-95 transition duration-200 font-semibold"
        >
          Poke Gallery
        </button>

        <button
          onClick={() => navigate("/pokemon")}
          className="py-3 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 
         active:scale-95 transition duration-200 font-semibold"
        >
          Pokémon
        </button>

        <button
          onClick={() => navigate("/getdog")}
          className="py-3 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 
         active:scale-95 transition duration-200 font-semibold sm:col-span-2"
        >
          Get Dog
        </button>
      </div>
    </main>
  );
};
