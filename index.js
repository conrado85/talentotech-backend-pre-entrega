


const metodo = process.argv[2];
const ruta = process.argv[3];

const API_URL = 'https://fakestoreapi.com';

async function ejecutarComando() {
    try {

       //consultar todos los productos de pagina  fakestoreapi

        if (metodo === 'GET' && ruta === 'products') {
            console.log("consultando todos los productos.");
            const response = await fetch(`${API_URL}/products`);
            const data = await response.json();
            console.log(data);
        }
        
        console.error(error);
      }
      catch (error) {
        console.error("Error al ejecutar el comando:", error);
       }
}

// ejecutamos la función principal
ejecutarComando();