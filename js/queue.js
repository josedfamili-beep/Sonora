/*
|--------------------------------------------------------------------------
| SONORA — QUEUE
|--------------------------------------------------------------------------
| Sistema de cola de reproducción.
|
| La cola puede representar:
|
| - Toda la biblioteca
| - Un álbum
| - Un artista
| - Una carpeta
| - Una playlist
| - Cualquier conjunto de canciones
|--------------------------------------------------------------------------
*/


let queue = [];

let currentIndex = -1;


/*
|--------------------------------------------------------------------------
| Modos Repeat
|--------------------------------------------------------------------------
*/

export const REPEAT_MODES = {

    OFF: "off",

    QUEUE: "queue",

    SONG: "song"

};


let repeatMode =
    REPEAT_MODES.OFF;


/*
|--------------------------------------------------------------------------
| Obtener cola
|--------------------------------------------------------------------------
*/

export function getQueue() {

    return [...queue];

}


/*
|--------------------------------------------------------------------------
| Obtener índice actual
|--------------------------------------------------------------------------
*/

export function getCurrentIndex() {

    return currentIndex;

}


/*
|--------------------------------------------------------------------------
| Establecer índice actual
|--------------------------------------------------------------------------
*/

export function setCurrentIndex(index) {

    if (
        index >= 0 &&
        index < queue.length
    ) {

        currentIndex = index;

    }

}


/*
|--------------------------------------------------------------------------
| Crear una nueva cola
|--------------------------------------------------------------------------
*/

export function setQueue(
    songs,
    startIndex = 0
) {

    if (!Array.isArray(songs)) {

        queue = [];

        currentIndex = -1;

        return;

    }


    queue = [
        ...songs
    ];


    if (
        queue.length === 0
    ) {

        currentIndex = -1;

        return;

    }


    currentIndex =
        Math.max(
            0,
            Math.min(
                startIndex,
                queue.length - 1
            )
        );

}


/*
|--------------------------------------------------------------------------
| Limpiar cola
|--------------------------------------------------------------------------
*/

export function clearQueue() {

    queue = [];

    currentIndex = -1;

}


/*
|--------------------------------------------------------------------------
| Obtener canción actual
|--------------------------------------------------------------------------
*/

export function getCurrentSong() {

    if (
        currentIndex < 0 ||
        currentIndex >= queue.length
    ) {

        return null;

    }


    return queue[currentIndex];

}


/*
|--------------------------------------------------------------------------
| Obtener siguiente canción sin cambiar índice
|--------------------------------------------------------------------------
*/

export function peekNextSong() {

    if (
        queue.length === 0
    ) {

        return null;

    }


    if (
        repeatMode ===
        REPEAT_MODES.SONG
    ) {

        return queue[currentIndex];

    }


    const nextIndex =
        currentIndex + 1;


    if (
        nextIndex >= queue.length
    ) {

        if (
            repeatMode ===
            REPEAT_MODES.QUEUE
        ) {

            return queue[0];

        }


        return null;

    }


    return queue[nextIndex];

}


/*
|--------------------------------------------------------------------------
| Siguiente canción
|--------------------------------------------------------------------------
*/

export function getNextSong() {

    if (
        queue.length === 0
    ) {

        return null;

    }


    /*
    |--------------------------------------------------------------------------
    | Repetir canción
    |--------------------------------------------------------------------------
    */

    if (
        repeatMode ===
        REPEAT_MODES.SONG
    ) {

        return queue[currentIndex];

    }


    let nextIndex =
        currentIndex + 1;


    /*
    |--------------------------------------------------------------------------
    | Llegamos al final
    |--------------------------------------------------------------------------
    */

    if (
        nextIndex >= queue.length
    ) {

        if (
            repeatMode ===
            REPEAT_MODES.QUEUE
        ) {

            nextIndex = 0;

        } else {

            return null;

        }

    }


    currentIndex =
        nextIndex;


    return queue[currentIndex];

}


/*
|--------------------------------------------------------------------------
| Canción anterior
|--------------------------------------------------------------------------
*/

export function getPreviousSong() {

    if (
        queue.length === 0
    ) {

        return null;

    }


    let previousIndex =
        currentIndex - 1;


    if (
        previousIndex < 0
    ) {

        previousIndex =
            queue.length - 1;

    }


    currentIndex =
        previousIndex;


    return queue[currentIndex];

}


/*
|--------------------------------------------------------------------------
| Shuffle
|--------------------------------------------------------------------------
*/

export function shuffleQueue() {

    if (
        queue.length <= 1
    ) {

        return;

    }


    /*
    |--------------------------------------------------------------------------
    | Guardamos la canción actual
    |--------------------------------------------------------------------------
    */

    const currentSong =
        queue[currentIndex];


    /*
    |--------------------------------------------------------------------------
    | Mezclar
    |--------------------------------------------------------------------------
    */

    const shuffled =
        [...queue];


    for (
        let i = shuffled.length - 1;
        i > 0;
        i--
    ) {

        const j =
            Math.floor(
                Math.random() * (i + 1)
            );


        [
            shuffled[i],
            shuffled[j]
        ] = [
            shuffled[j],
            shuffled[i]
        ];

    }


    /*
    |--------------------------------------------------------------------------
    | Mantener la canción actual
    | como primera.
    |--------------------------------------------------------------------------
    */

    const currentPosition =
        shuffled.indexOf(
            currentSong
        );


    if (
        currentPosition > 0
    ) {

        [
            shuffled[0],
            shuffled[currentPosition]
        ] = [
            shuffled[currentPosition],
            shuffled[0]
        ];

    }


    queue =
        shuffled;


    currentIndex = 0;

}


/*
|--------------------------------------------------------------------------
| Cambiar Repeat
|--------------------------------------------------------------------------
*/

export function setRepeatMode(
    mode
) {

    if (
        !Object.values(
            REPEAT_MODES
        ).includes(mode)
    ) {

        return;

    }


    repeatMode =
        mode;

}


/*
|--------------------------------------------------------------------------
| Obtener Repeat
|--------------------------------------------------------------------------
*/

export function getRepeatMode() {

    return repeatMode;

}


/*
|--------------------------------------------------------------------------
| Cambiar entre modos Repeat
|--------------------------------------------------------------------------
*/

export function cycleRepeatMode() {

    const modes = [

        REPEAT_MODES.OFF,

        REPEAT_MODES.QUEUE,

        REPEAT_MODES.SONG

    ];


    const current =
        modes.indexOf(
            repeatMode
        );


    const next =
        (
            current + 1
        ) %
        modes.length;


    repeatMode =
        modes[next];


    return repeatMode;

}