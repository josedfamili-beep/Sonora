/*
|--------------------------------------------------------------------------
| SONORA — METADATA
|--------------------------------------------------------------------------
| Responsable de:
|
| - Detectar archivos de audio
| - Leer metadatos
| - Extraer portada
| - Crear URL para reproducir el archivo
|--------------------------------------------------------------------------
*/

import { parseBlob } from "music-metadata";


/*
|--------------------------------------------------------------------------
| Extensiones compatibles
|--------------------------------------------------------------------------
*/

const AUDIO_EXTENSIONS = [
    ".mp3",
    ".wav",
    ".ogg",
    ".m4a",
    ".aac",
    ".flac",
    ".opus",
    ".webm"
];


/*
|--------------------------------------------------------------------------
| Comprobar si un archivo es de audio
|--------------------------------------------------------------------------
*/

export function isAudioFile(file) {

    const filename =
        file.name.toLowerCase();

    return AUDIO_EXTENSIONS.some(
        extension =>
            filename.endsWith(extension)
    );

}


/*
|--------------------------------------------------------------------------
| Eliminar extensión
|--------------------------------------------------------------------------
*/

export function removeExtension(filename) {

    return filename.replace(
        /\.[^/.]+$/,
        ""
    );

}


/*
|--------------------------------------------------------------------------
| Crear URL de portada
|--------------------------------------------------------------------------
*/

function createCoverURL(picture) {

    if (!picture) {
        return null;
    }

    try {

        const blob =
            new Blob(
                [picture.data],
                {
                    type:
                        picture.format ||
                        "image/jpeg"
                }
            );

        return URL.createObjectURL(blob);

    } catch (error) {

        console.warn(
            "No se pudo crear la portada:",
            error
        );

        return null;

    }

}


/*
|--------------------------------------------------------------------------
| Leer metadatos
|--------------------------------------------------------------------------
*/

export async function readMetadata(
    file,
    folder = "Carpeta principal"
) {

    const audioURL =
        URL.createObjectURL(file);


    try {

        const metadata =
            await parseBlob(file);


        const common =
            metadata.common;

        const format =
            metadata.format;


        /*
        |--------------------------------------------------------------------------
        | Portada
        |--------------------------------------------------------------------------
        */

        let cover = null;

        if (
            common.picture &&
            common.picture.length > 0
        ) {

            cover =
                createCoverURL(
                    common.picture[0]
                );

        }


        /*
        |--------------------------------------------------------------------------
        | Información
        |--------------------------------------------------------------------------
        */

        return {

            id: crypto.randomUUID(),

            file,

            url: audioURL,

            title:
                common.title ||
                removeExtension(file.name),

            artist:
                common.artist ||
                "Artista desconocido",

            album:
                common.album ||
                "Álbum desconocido",

            genre:
                common.genre?.[0] ||
                "Sin género",

            year:
                common.year ||
                null,

            track:
                common.track?.no ||
                null,

            disc:
                common.disk?.no ||
                1,

            cover,

            duration:
                format.duration ||
                0,
            folder

        };

    } catch (error) {

        console.warn(
            `No se pudieron leer los metadatos de ${file.name}`,
            error,
            folder
        );


        /*
        |--------------------------------------------------------------------------
        | Fallback
        |--------------------------------------------------------------------------
        */

        return {

            id: crypto.randomUUID(),

            file,

            url: audioURL,

            title:
                removeExtension(file.name),

            artist:
                "Artista desconocido",

            album:
                "Álbum desconocido",

            genre:
                "Sin género",

            year:
                null,

            track:
                null,

            disc:
                1,

            cover:
                null,

            duration:
                0

        };

    }

}