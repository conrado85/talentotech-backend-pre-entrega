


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
        
        // cosultamos el producto por id
       
        else if (metodo === 'GET' && ruta && ruta.startsWith('products/')) {
            console.log(`buscando el producto`);
            const response = await fetch(`${API_URL}/${ruta}`);           
            const data = await response.json();
            console.log(data);
        }

        

    } catch (error) {
        console.error("hubo un error al conectar con la API:", error.message);
    }
}

// ejecutamos la función principal
ejecutarComando();