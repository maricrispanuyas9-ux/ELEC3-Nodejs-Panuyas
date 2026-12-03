
/*
Name: Maricris Panuyas
Section: IV-BSIT C
Activity: N4 - Basic HTTP Server
*/

const http = require("http");

const PORT = 8000;

// Navigation buttons
const navigation = `
    <button onclick="location.href='/'">Home</button>
    <button onclick="location.href='/about'">About</button>
    <button onclick="location.href='/contact'">Contact</button>
    <hr>
`;

// Create the HTTP server
const server = http.createServer((req, res) => {

    res.setHeader("Content-Type", "text/html; charset=utf-8");

    // Home Page
    if (req.url === "/") {
        res.statusCode = 200;
        res.end(`
            ${navigation}
            <h1>Welcome to My Website</h1>
            <p>Name: Maricris Panuyas</p>
            <p>Section: IV-BSIT C</p>
            <p>ELEC 3 Set 2 - Node.js</p>
        `);
    }

    // About Page
    else if (req.url === "/about") {
        res.statusCode = 200;
        res.end(`
            ${navigation}
            <h1>About Me</h1>
            <p>I am currently learning Node.js programming.</p>
            <p> And i love reading a wattpad book.</p>
        `);
    }

    // Contact Page
    else if (req.url === "/contact") {
        res.statusCode = 200;
        res.end(`
            ${navigation}
            <h1>Contact Page</h1>
            <p>Name: Maricris Panuyas</p>
            <p>Section: IV-BSIT C</p>
            <p>Number:09287846312
            <p>You may contact me through my gmail account maricrispanuyas@gmail.com.</p>
        `);
    }

    // Invalid URL
    else {
        res.statusCode = 404;
        res.end(`
            ${navigation}
            <h1>404 - Page not found</h1>
        `);
    }
});

// Start the server
server.listen(PORT, () => {
    console.log("Maricris Panuyas - IV-BSIT C");
    console.log(`Server running at http://localhost:${PORT}`);
});
