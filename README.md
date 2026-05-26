# Trabajo Práctico: Gestión de Productos con Node.js y FakeStore API

Este proyecto es una aplicación de consola construida con **Node.js** que interactúa con la API pública de **FakeStore**. Permite realizar operaciones CRUD básicas (Consultar todos los productos, consultar uno específico, crear y eliminar) directamente desde la terminal de comandos.

---

## 🛠️ Tecnologías y Conceptos Aplicados

* **Node.js**: Entorno de ejecución para JavaScript en el backend.
* **ESModules**: Configurado mediante `"type": "module"` para utilizar la sintaxis moderna de importaciones/exportaciones y `fetch` global.
* **Manejo de Asincronismo (Promesas)**: Uso de estructuras `async/await` para gestionar las peticiones a la API de internet sin bloquear la ejecución del programa.
* **Variables de Entorno de Proceso (`process.argv`)**: Captura y lectura de los argumentos e instrucciones enviados por el usuario desde la línea de comandos.
* **Métodos de Strings (`.startsWith()`)**: Implementación de lógica fluida para identificar rutas dinámicas (como `products/<id>`).

---

## 🚀 Configuración e Inicialización

1. **Inicialización del proyecto**:
   ```bash
   npm init -y
   ```

### 📂 Intruciones de uso y comandos.
El sistema intercepta el **metodo** y la **ruta** pasada como argumento para determinar la accion a ejecutar

**1.Consultar todos los productos(GET)**

Realiza una peticion asincronica y devuelve la lista completa de productos en formato **json** 

```   
npm run start GET products

```

**2.Consultar un producto especifico(GET  dinamico)**

Utiliza el metodo .startsWith('products/') para capturar cualquier ID numerico provisto yy traer el detalle de ese pruducto individual.

```
npm run start GET products/15

```
**3.Crear un producto nuevo(POST)**

Envía un objeto de configuración en la petición fetch con los datos del nuevo producto recibidos por la terminal (title, price y category). Retorna el ID asignado por la API.

```
npm run start POST products "T-Shirt-Rex" 300 remeras
```
**Nota: Si el título tiene espacios, debe envolverse entre comillas.**

**4.Eliminar un producto(DELETE)**

Envía una petición con el método DELETE hacia el ID especificado en la ruta y muestra la respuesta de confirmación de la API.

```
npm run start DELETE products/15
```