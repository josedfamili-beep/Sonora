/*
|--------------------------------------------------------------------------
| SONORA — LIBRARY
|--------------------------------------------------------------------------
| Responsable de:
|
| - Almacenar canciones
| - Organizar artistas
| - Organizar álbumes
| - Organizar géneros
| - Organizar carpetas
| - Buscar canciones
|--------------------------------------------------------------------------
*/


let songs = [];


/*
|--------------------------------------------------------------------------
| Obtener todas las canciones
|--------------------------------------------------------------------------
*/

export function getSongs() {

    return [...songs];

}


/*
|--------------------------------------------------------------------------
| Limpiar biblioteca
|--------------------------------------------------------------------------
*/

export function clearLibrary() {

    songs = [];

}


/*
|--------------------------------------------------------------------------
| Agregar una canción
|--------------------------------------------------------------------------
*/

export function addSong(song) {

    if (!song) {
        return;
    }


    songs.push(song);

}


/*
|--------------------------------------------------------------------------
| Agregar varias canciones
|--------------------------------------------------------------------------
*/

export function addSongs(newSongs) {

    if (!Array.isArray(newSongs)) {
        return;
    }


    newSongs.forEach(song => {

        addSong(song);

    });

}


/*
|--------------------------------------------------------------------------
| Cantidad de canciones
|--------------------------------------------------------------------------
*/

export function getSongCount() {

    return songs.length;

}


/*
|--------------------------------------------------------------------------
| Obtener artistas
|--------------------------------------------------------------------------
*/

export function getArtists() {

    const artists =
        new Map();


    songs.forEach(song => {

        const artist =
            song.artist ||
            "Artista desconocido";


        if (!artists.has(artist)) {

            artists.set(
                artist,
                []
            );

        }


        artists
            .get(artist)
            .push(song);

    });


    return artists;

}


/*
|--------------------------------------------------------------------------
| Obtener álbumes
|--------------------------------------------------------------------------
*/

export function getAlbums() {

    const albums =
        new Map();


    songs.forEach(song => {

        const artist =
            song.artist ||
            "Artista desconocido";


        const album =
            song.album ||
            "Álbum desconocido";


        const key =
            `${artist}|||${album}`;


        if (!albums.has(key)) {

            albums.set(
                key,
                {
                    name: album,
                    artist,
                    songs: []
                }
            );

        }


        albums
            .get(key)
            .songs
            .push(song);

    });


    /*
    |--------------------------------------------------------------------------
    | Ordenar canciones de los álbumes
    |--------------------------------------------------------------------------
    */

    albums.forEach(album => {

        album.songs.sort(
            compareTrackNumber
        );

    });


    return albums;

}


/*
|--------------------------------------------------------------------------
| Obtener géneros
|--------------------------------------------------------------------------
*/

export function getGenres() {

    const genres =
        new Map();


    songs.forEach(song => {

        const genre =
            song.genre ||
            "Sin género";


        if (!genres.has(genre)) {

            genres.set(
                genre,
                []
            );

        }


        genres
            .get(genre)
            .push(song);

    });


    return genres;

}


/*
|--------------------------------------------------------------------------
| Obtener carpetas
|--------------------------------------------------------------------------
|
| Utilizamos la ruta relativa cuando está disponible.
| Esto nos permitirá organizar posteriormente:
|
| Biblioteca
| ├── Música
| ├── Rock
| ├── Pop
| └── ...
|--------------------------------------------------------------------------
*/

export function getFolders() {

    const folders =
        new Map();


    songs.forEach(song => {

        const folder =
            song.folder ||
            "Carpeta principal";


        if (!folders.has(folder)) {

            folders.set(
                folder,
                []
            );

        }


        folders
            .get(folder)
            .push(song);

    });


    return folders;

}


/*
|--------------------------------------------------------------------------
| Buscar canciones
|--------------------------------------------------------------------------
*/

export function searchSongs(query) {

    const search =
        query
            .toLowerCase()
            .trim();


    if (!search) {

        return getSongs();

    }


    return songs.filter(song => {

        const text = [

            song.title,
            song.artist,
            song.album,
            song.genre

        ]
            .join(" ")
            .toLowerCase();


        return text.includes(
            search
        );

    });

}


/*
|--------------------------------------------------------------------------
| Canciones de un artista
|--------------------------------------------------------------------------
*/

export function getSongsByArtist(
    artist
) {

    return songs
        .filter(
            song =>
                song.artist === artist
        )
        .sort(
            compareTrackNumber
        );

}


/*
|--------------------------------------------------------------------------
| Canciones de un álbum
|--------------------------------------------------------------------------
*/

export function getSongsByAlbum(
    artist,
    album
) {

    return songs
        .filter(
            song =>
                song.artist === artist &&
                song.album === album
        )
        .sort(
            compareTrackNumber
        );

}


/*
|--------------------------------------------------------------------------
| Canciones de un género
|--------------------------------------------------------------------------
*/

export function getSongsByGenre(
    genre
) {

    return songs.filter(
        song =>
            song.genre === genre
    );

}


/*
|--------------------------------------------------------------------------
| Canciones de una carpeta
|--------------------------------------------------------------------------
*/

export function getSongsByFolder(
    folder
) {

    return songs.filter(
        song =>
            song.folder === folder
    );

}


/*
|--------------------------------------------------------------------------
| Ordenar por número de pista
|--------------------------------------------------------------------------
*/

function compareTrackNumber(
    a,
    b
) {

    const trackA =
        Number(a.track) || 9999;


    const trackB =
        Number(b.track) || 9999;


    return trackA - trackB;

}