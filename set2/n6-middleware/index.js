
/*
Name: Maricris Panuyas
Section: IV-BSIT C
Activity: N6 - Middleware and API Testing
*/

const http = require("http");

const PORT = 8000;

// Sample product records
let products = [
    { id: 1, name: "Notebook", price: 45, quantity: 20 },
    { id: 2, name: "Ballpen", price: 15, quantity: 50 },
    { id: 3, name: "Pencil", price: 10, quantity: 30 }
];

let nextId = 4;

// Logger Middleware
function logger(req, res, next) {
    const dateTime = new Date().toLocaleString();

    console.log(`[${dateTime}] ${req.method} ${req.url}`);

    next();
}

// JSON Middleware
function jsonMiddleware(req, res, next) {
    res.setHeader("Content-Type", "application/json");

    next();
}

// Function for sending JSON responses
function sendJSON(res, status, data) {
    res.statusCode = status;
    res.end(JSON.stringify(data, null, 2));
}

// Function for reading the request body
function readBody(req, callback) {
    let body = "";

    req.on("data", chunk => {
        body += chunk.toString();
    });

    req.on("end", () => {
        let data;

        try {
            data = JSON.parse(body);
        } catch (error) {
            return callback(error);
        }

        callback(null, data);
    });
}

// Validate product information
function isValidProduct(data) {
    return data &&
        typeof data.name === "string" &&
        data.name.trim() !== "" &&
        typeof data.price === "number" &&
        Number.isFinite(data.price) &&
        data.price >= 0 &&
        Number.isInteger(data.quantity) &&
        data.quantity >= 0;
}

// API Route Handler
function handleRoutes(req, res) {

    const method = req.method;
    const url = req.url;

    const match = url.match(/^\/api\/products\/(\d+)$/);
    const id = match ? Number(match[1]) : null;

    // GET - Display all products
    if (method === "GET" && url === "/api/products") {
        sendJSON(res, 200, products);
    }

    // GET - Display a specific product
    else if (method === "GET" && match) {

        const product = products.find(p => p.id === id);

        if (product) {
            sendJSON(res, 200, product);
        } else {
            sendJSON(res, 404, {
                message: "Product not found"
            });
        }
    }

    // POST - Add a new product
    else if (method === "POST" && url === "/api/products") {

        readBody(req, (error, data) => {

            if (error || !isValidProduct(data)) {
                return sendJSON(res, 400, {
                    message: "Invalid product data"
                });
            }

            const newProduct = {
                id: nextId++,
                name: data.name,
                price: data.price,
                quantity: data.quantity
            };

            products.push(newProduct);

            sendJSON(res, 201, newProduct);
        });
    }

    // PUT - Update a product
    else if (method === "PUT" && match) {

        readBody(req, (error, data) => {

            const product = products.find(p => p.id === id);

            if (!product) {
                return sendJSON(res, 404, {
                    message: "Product not found"
                });
            }

            if (error || !isValidProduct(data)) {
                return sendJSON(res, 400, {
                    message: "Invalid product data"
                });
            }

            product.name = data.name;
            product.price = data.price;
            product.quantity = data.quantity;

            sendJSON(res, 200, product);
        });
    }

    // DELETE - Remove a product
    else if (method === "DELETE" && match) {

        const index = products.findIndex(p => p.id === id);

        if (index === -1) {
            return sendJSON(res, 404, {
                message: "Product not found"
            });
        }

        products.splice(index, 1);

        sendJSON(res, 200, {
            message: "Product deleted successfully"
        });
    }

    // Invalid endpoint
    else {
        sendJSON(res, 404, {
            message: "Endpoint not found"
        });
    }
}

// Create the server and execute middleware
const server = http.createServer((req, res) => {

    logger(req, res, () => {

        jsonMiddleware(req, res, () => {

            handleRoutes(req, res);

        });
    });
});

// Start the server
server.listen(PORT, () => {
    console.log("Maricris Panuyas - IV-BSIT C");
    console.log("N6 - Middleware and API Testing");
    console.log(`Server running at http://localhost:${PORT}`);
});
