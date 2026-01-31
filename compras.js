const lista = document.getElementById("lista");

let productos = JSON.parse(localStorage.getItem("productos")) || [];

function guardar() {
    localStorage.setItem("productos", JSON.stringify(productos));
}

function agregarProducto() {
    const nombre = document.getElementById("producto").value;
    const categoria = document.getElementById("categoria").value;

    if (!nombre || !categoria) return;

    productos.push({
        nombre,
        categoria,
        comprado: false
    });

    guardar();
    mostrarProductos();

    document.getElementById("producto").value = "";
    document.getElementById("categoria").value = "";
}

function mostrarProductos(arr = productos) {
    lista.innerHTML = "";

    arr.forEach((p, i) => {
        const li = document.createElement("li");
        li.textContent = `${p.nombre} (${p.categoria})`;

        if (p.comprado) {
            li.style.textDecoration = "line-through";
        }

        li.onclick = () => {
            productos[i].comprado = !productos[i].comprado;
            guardar();
            mostrarProductos();
        };

        const btn = document.createElement("button");
        btn.textContent = "X";
        btn.onclick = e => {
            e.stopPropagation();
            productos.splice(i, 1);
            guardar();
            mostrarProductos();
        };

        li.appendChild(btn);
        lista.appendChild(li);
    });
}

function filtrarProductos() {
    const filtro = document.getElementById("filtro").value.toLowerCase();
    const resultado = productos.filter(
        p => p.categoria.toLowerCase() === filtro
    );
    mostrarProductos(resultado);
}

mostrarProductos();
