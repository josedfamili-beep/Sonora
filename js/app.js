/*
|--------------------------------------------------------------------------
| SONORA — APP
|--------------------------------------------------------------------------
| Punto central de la aplicación.
|--------------------------------------------------------------------------
*/


import {

    getSongs,
    getArtists,
    getAlbums,
    getGenres

} from "./library.js";


import {

    getQueue

} from "./queue.js";


import {

    getAudio

} from "./player.js";


/*
|--------------------------------------------------------------------------
| Estado de la aplicación
|--------------------------------------------------------------------------
*/

export const appState = {

    libraryLoaded: false,

    currentView: "songs"

};


/*
|--------------------------------------------------------------------------
| Inicializar
|--------------------------------------------------------------------------
*/

export function initializeApp() {

    console.log(
        "Sonora iniciada correctamente."
    );


    console.log(
        "Canciones:",
        getSongs().length
    );


    console.log(
        "Artistas:",
        getArtists().size
    );


    console.log(
        "Álbumes:",
        getAlbums().size
    );


    console.log(
        "Géneros:",
        getGenres().size
    );


    console.log(
        "Cola:",
        getQueue().length
    );


    console.log(
        "Audio:",
        getAudio()
    );

}