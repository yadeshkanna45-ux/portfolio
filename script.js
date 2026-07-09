const api = "http://localhost:3000/products";

async function loadProducts() {
    const res = await fetch(api);
    const products = await res.json();

    const list = document.getElementById("productList");
    list.innerHTML = "";

    products.forEach(product => {
        const li = document.createElement("li");

        li.innerHTML = `
            <span>${product.name} - ₹${product.price}</span>
            <button class="delete-btn" onclick="deleteProduct(${product.id})">Delete</button>
        `;

        list.appendChild(li);
    });
}

async function addProduct() {
    const name = document.getElementById("name").value.trim();
    const price = document.getElementById("price").value.trim();

    if (name === "" || price === "") {
        alert("Please fill all fields");
        return;
    }

    await fetch(api, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, price })
    });

    document.getElementById("name").value = "";
    document.getElementById("price").value = "";

    loadProducts();
}

async function deleteProduct(id) {
    await fetch(`${api}/${id}`, {
        method: "DELETE"
    });

    loadProducts();
}

loadProducts();