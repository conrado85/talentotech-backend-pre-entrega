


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
           //.startsWith() es un método de los Strings (textos) que verifica si el texto comienza con la cadena especificada, en este caso 'products/'. Esto nos ayuda a asegurarnos de que la ruta es del tipo 'products/{id}' antes de intentar hacer la consulta.
            console.log(`buscando el producto`);
            const response = await fetch(`${API_URL}/${ruta}`);           
            const data = await response.json();
            console.log(data);
        }

        // creo un nuevo producto, para esto necesito pasar el titulo, precio y categoria por consola 

        else if (metodo === 'POST' && ruta === 'products') {
            const title = process.argv[4];
            const price = process.argv[5];
            const category = process.argv[6];

            if (!title || !price || !category) {
                return console.log("error: Faltan datos para la creacioin del producto.");
            }

            console.log(" creando nuevo producto");
            
            // Para hacer un POST, fetch necesita un objeto de configuración
            
            const response = await fetch(`${API_URL}/products`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: title,
                    price: Number(price), // convertir el precio a número
                    description: 'Descripción por defecto',
                    category: category
                })
            });
                    

            const data = await response.json();
            console.log(` producto creado con éxito. ID asignado: ${data.id}`);
        }

       // el caso de eliminar un producto, para esto necesito pasar el id del producto por consola

        else if (metodo === 'DELETE' && ruta && ruta.startsWith('products/')) {
            console.log(` eliminando producto...`);
            
            // Para eliminar, pasamos el método DELETE en la configuración de fetch

            const response = await fetch(`${API_URL}/${ruta}`, {
                method: 'DELETE'
            });
            const data = await response.json();
            console.log(" producto eliminado. Respuesta de la API:", data);
        }
        
        //caso de mal tipado o comando no reconocido
        else {
            console.log("comando no reconocido. Verifica el método y la ruta.");
        }

    } catch (error) {
        console.error("hubo un error al conectar con la API:", error.message);
    }
}

// ejecutamos la función principal
ejecutarComando();