const { app, BrowserWindow } = require("electron");
const path = require("path");


/*
|--------------------------------------------------------------------------
| Crear ventana principal
|--------------------------------------------------------------------------
*/

function createWindow() {

    const mainWindow = new BrowserWindow({

        width: 1400,

        height: 900,

        minWidth: 1000,

        minHeight: 650,

        backgroundColor: "#09090b",

        title: "Sonora",

        webPreferences: {

            // Seguridad:
            // El renderer no tiene acceso directo a Node.js.
            nodeIntegration: false,

            contextIsolation: true

        }

    });


    /*
    |--------------------------------------------------------------------------
    | Cargar nuestra interfaz HTML
    |--------------------------------------------------------------------------
    */

    mainWindow.loadFile(
        path.join(__dirname, "index.html")
    );


    /*
    |--------------------------------------------------------------------------
    | Abrir DevTools durante el desarrollo
    |--------------------------------------------------------------------------
    |
    | Déjalo activo por ahora para poder detectar errores.
    | Más adelante lo eliminaremos.
    |
    */

    mainWindow.webContents.openDevTools();

}


/*
|--------------------------------------------------------------------------
| Cuando Electron esté listo
|--------------------------------------------------------------------------
*/

app.whenReady().then(() => {

    createWindow();


    /*
    |--------------------------------------------------------------------------
    | macOS
    |--------------------------------------------------------------------------
    */

    app.on("activate", () => {

        if (
            BrowserWindow.getAllWindows().length === 0
        ) {

            createWindow();

        }

    });

});


/*
|--------------------------------------------------------------------------
| Cerrar aplicación
|--------------------------------------------------------------------------
*/

app.on("window-all-closed", () => {

    /*
    | En Windows y Linux la aplicación termina
    | cuando se cierran todas las ventanas.
    */

    if (process.platform !== "darwin") {

        app.quit();

    }

});