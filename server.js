const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

let products = [];

app.get("/products", (req, res) => {
    res.json(products);
});

app.post("/products", (req, res) => {
    const { name, price } = req.body;

    if (!name || !price) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const product = {
        id: Date.now(),
        name,
        price
    };

    products.push(product);
    res.json(product);
});

app.delete("/products/:id", (req, res) => {
    const id = Number(req.params.id);

    products = products.filter(product => product.id !== id);

    res.json({ message: "Product deleted successfully" });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});