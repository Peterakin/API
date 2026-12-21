const express = require("express")
const app = express()

const PORT = 3000;

app.use(express.json())

const products = []

// CREATE PRODUCTS
app.post("/api/products", (req, res) => {
    const {id, name, price, description, size, color, quantity} = req.body;
    if (!name || !price) {
        return res.status(400).json({ error: "Name and price are required"});
    }else {
        const newProduct = {id, name, price, description, size, color, quantity}
        products.push(newProduct)
        res.status(201).json({message: "Products added successfully",newProduct})
    }
})

// GET ALL PRODUCTS
app.get("/api/products", (req, res) => {
    res.json(products);
})

// GET PRODUCT BY ID
app.get("/api/products/:id", (req, res) => {
    const {id} = req.params;

    const product = products.find(product => product.id === id);

    if(!product) {
        return res.status(404).json({
            error:"Product not found"
        })
    }
    res.json(product)
})

// UPDATE PRODUCT 
app.patch("/api/products/:id", (req, res) => {
    const {id} = req.params

    const product = products.find(product => product.id === id);

    if(!product) {
        return res.status(404).json({
            error: "Product not found"
        });
    }

    const allowedFields = [
        "name",
        "price",
        "description",
        "size",
        "color",
        "quantity"
    ]

    const updates = Object.keys(req.body);

    if(updates.length === 0 || updates.some(field => !allowedFields.includes(field))) {
        return res.status(400).json({
    error: "Provide valid product fields to update"
    });
}

if (updates.includes("name") && !req.body.name) {
    return res.status(400).json({
        error: "Product name cannot be empty"
    })
}

if (updates.includes("price") && (typeof req.body.price !== "number" || !Number.isFinite(req.body.price))){
    return res.status(400).json({
        error: "Price must be a valid number"
    })
}

Object.assign(product, req.body);

res.json({
    message: "Product updated successfully",
    product
});
})

// DELETE PRODUCT
app.delete("/api/products/:id", (req,res) => {
    const {id} = req.params;

    const productIndex = products.findIndex(product => product.id === id);

    if (productIndex === -1){
        return res.status(404).json({
            error: "Product not found"
        });
    }
    
    const deletedProduct = products.splice(productIndex, 1);

    res.json({
        message:"Product deleted Successfully",
        product: deletedProduct[0]
    })
})

//START SERVER
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
});















// app.get("/", (req, res) => {
//     res.send("Hello world!!!")
// })


// app.get("/api/data", (req, res) => {
//     const data = {
//         message: 'Hi',
//         timestamp: new Date()
//     }
//      res.json(data);
// })
