/*
|--------------------------------------------------------------------------
| SONORA — CONTEXT
|--------------------------------------------------------------------------
| Crea colas de reproducción dependiendo del contexto.
|
| Contextos disponibles:
|
| - Biblioteca
| - Álbum
| - Artista
| - Género
| - Carpeta
|--------------------------------------------------------------------------
*/

import {
    getSongs,
    getSongsByArtist,
    getSongsByAlbum,
    getSongsByGenre,
    getSongsByFolder
} from "./library.js";


import {
    setQueue
} from "./queue.js";


/*
|--------------------------------------------------------------------------
| Reproducir biblioteca
|--------------------------------------------------------------------------
*/

export function playLibrary(
    startIndex = 0
) {

    const songs =
        getSongs();


    if (
        songs.length === 0
    ) {

        return null;

    }


    setQueue(
        songs,
        startIndex
    );


    return songs[startIndex];

}


/*
|--------------------------------------------------------------------------
| Reproducir artista
|--------------------------------------------------------------------------
*/

export function playArtist(
    artist,
    startIndex = 0
) {

    const songs =
        getSongsByArtist(
            artist
        );


    if (
        songs.length === 0
    ) {

        return null;

    }


    setQueue(
        songs,
        startIndex
    );


    return songs[startIndex];

}


/*
|--------------------------------------------------------------------------
| Reproducir álbum
|--------------------------------------------------------------------------
*/

export function playAlbum(
    artist,
    album,
    startIndex = 0
) {

    const songs =
        getSongsByAlbum(
            artist,
            album
        );


    if (
        songs.length === 0
    ) {

        return null;

    }


    setQueue(
        songs,
        startIndex
    );


    return songs[startIndex];

}


/*
|--------------------------------------------------------------------------
| Reproducir género
|--------------------------------------------------------------------------
*/

export function playGenre(
    genre,
    startIndex = 0
) {

    const songs =
        getSongsByGenre(
            genre
        );


    if (
        songs.length === 0
    ) {

        return null;

    }


    setQueue(
        songs,
        startIndex
    );


    return songs[startIndex];

}


/*
|--------------------------------------------------------------------------
| Reproducir carpeta
|--------------------------------------------------------------------------
*/

export function playFolder(
    folder,
    startIndex = 0
) {

    const songs =
        getSongsByFolder(
            folder
        );


    if (
        songs.length === 0
    ) {

        return null;

    }


    setQueue(
        songs,
        startIndex
    );


    return songs[startIndex];

}
