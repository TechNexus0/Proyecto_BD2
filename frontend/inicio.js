const API_URL = "https://proyecto-bd2-4a1d.onrender.com";

const productosInicio = document.getElementById("productosInicio");

async function cargarProductosInicio() {
    try {
        const respuesta = await fetch(`${API_URL}/productos`);

        if (!respuesta.ok) {
            throw new Error("No se pudieron consultar los productos");
        }

        const productos = await respuesta.json();

        productosInicio.innerHTML = "";

        if (productos.length === 0) {
            productosInicio.innerHTML = "<p>No hay productos disponibles actualmente.</p>";
            return;
        }

        productos.forEach((producto) => {
            const tarjeta = document.createElement("article");
            tarjeta.classList.add("producto-inicio");

            const nombre = document.createElement("h3");
            nombre.textContent = producto.nombre;

            const precio = document.createElement("p");
            precio.classList.add("precio-inicio");
            precio.textContent = `$${Number(producto.precio).toLocaleString("es-CO")}`;

            const stock = document.createElement("p");
            stock.textContent = `Disponibles: ${producto.stock}`;

            tarjeta.appendChild(nombre);
            tarjeta.appendChild(precio);
            tarjeta.appendChild(stock);

            productosInicio.appendChild(tarjeta);
        });

    } catch (error) {
        console.error("Error al cargar productos:", error);
        productosInicio.textContent = "No fue posible cargar los productos.";
    }
}

cargarProductosInicio();
