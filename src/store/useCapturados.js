import Swal from "sweetalert2";
import { create } from "zustand";
import sonido from '../assets/poke.m4a';

const audio = new Audio(sonido);

export const useCapturados = create((set, get) => ({
    capturados: JSON.parse(localStorage.getItem('equipo')) || [],
    capturar: (pokemon) => {
        const { capturados } = get();
        if (capturados.some(p => p.id === pokemon.id)) return;

        // max 6
        if (capturados.length >= 6) {
            Swal.fire({
                icon: "error",
                title: "no se puede agregar",
                text: "tu equipo esta lleno"
            });
            return;
        }
        audio.play();

        const updated = [...capturados, pokemon];
        localStorage.setItem('equipo', JSON.stringify(updated));

        set({ capturados: updated });
    },
    eliminar: (id) => {
        const updated = get().capturados.filter(p => p.id !== id);
        localStorage.setItem('equipo', JSON.stringify(updated));
        set({ capturados: updated });
    },

    estaCapturado: (id) => {
        return get().capturados.some(p => p.id === id);
    }

}));