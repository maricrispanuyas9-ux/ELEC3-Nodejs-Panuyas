# ELEC 3 - Node.js Programming

**Name:** Maricris Panuyas  
**Section:** IV-BSITC  
**Course:** ELEC 3 – Node.js  
**Set:** 1

## Activities

### N1 – Project Setup and Package Management

Folder: [n1-setup](set1/n1-setup)

This activity demonstrates npm initialization, package management, and npm scripts.

**How to run:**

```powershell
cd set1/n1-setup
npm install
npm start
```

**Sample Output:**

![N1 Output](set1/n1-setup/screenshots/npm-start.png)

### N2 – Modular Calculator

Folder: [n2-calculator](set1/n2-calculator)

This activity uses custom modules to perform five calculator operations.

**How to run:**

```powershell
cd set1/n2-calculator
node index.js add 12 8
node index.js subtract 20 7
node index.js multiply 2 7
node index.js divide 10 2
node index.js average 20 8
node index.js divide 10 0
node index.js power 10 2
```

**Sample Output:**

![N2 Output](set1/n2-calculator/screenshots/five-operation-output.png)

### N3 – File Manager

Folder: [n3-file-manager](set1/n3-file-manager)

This activity uses the built-in fs and path modules to create, read, update, delete, and list text files.

**How to run:**

```powershell
cd set1/n3-file-manager
node index.js create sample.txt "Hello"
node index.js read sample.txt
node index.js update sample.txt "New text"
node index.js list
node index.js delete sample.txt
node index.js read missing.txt
node index.js delete missing.txt
```

**Sample Output:**

![N3 Output](set1/n3-file-manager/screenshots/list.png)
```

---

# SET 2 – Node.js Activities

## N4 – Basic HTTP Server

**Folder:** `set2/n4-server`

This activity demonstrates how to create a basic HTTP server using Node.js's built-in HTTP module.

It includes routing for the home, about, and contact pages, as well as handling invalid URLs with a 404 response.

**How to run:**

```powershell
cd set2/n4-server
node index.js
```

**Screenshots:**

**1. Home Page**

![N4 Home](set2/n4-server/screenshots/Home.png)

**2. About Page**

![N4 About](set2/n4-server/screenshots/About.png)

**3. Contact Page**

![N4 Contact](set2/n4-server/screenshots/Contact%20page.png)

**4. Invalid URL**

![N4 Invalid](set2/n4-server/screenshots/Invalid.png)

---

## N5 – REST-style API

**Folder:** `set2/n5-api`

This activity demonstrates the development of a REST-style API using Node.js.

It supports GET, POST, PUT, and DELETE requests to manage product records stored in an array.

**How to run:**

```powershell
cd set2/n5-api
node index.js
```

**API Endpoints:**

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Retrieve all products |
| GET | `/api/products/:id` | Retrieve a specific product |
| POST | `/api/products` | Add a new product |
| PUT | `/api/products/:id` | Update an existing product |
| DELETE | `/api/products/:id` | Delete a product |

**Screenshots:**

**1. GET – All Products**

![N5 GET All](set2/n5-api/screenshots/Get%20All.png)

**2. GET – Specific Product**

![N5 GET Specific](set2/n5-api/screenshots/get-by-id.png)

**3. POST – Add Product**

![N5 POST](set2/n5-api/screenshots/Post.png)

**4. PUT – Update Product**

![N5 PUT](set2/n5-api/screenshots/Put.png)

**5. DELETE – Remove Product**

![N5 DELETE](set2/n5-api/screenshots/Delete.png)

**6. Product Not Found**

![N5 Not Found](set2/n5-api/screenshots/Not%20found.png)

**7. Invalid Endpoint**

![N5 Invalid Endpoint](set2/n5-api/screenshots/End%20point.png)

---

## N6 – Middleware and API Testing

**Folder:** `set2/n6-middleware`

This activity extends the N5 REST-style API by implementing custom middleware.

It includes a logger middleware that records incoming HTTP requests and a JSON middleware that sets the response Content-Type header to `application/json`.

The API also supports GET, POST, PUT, and DELETE requests for managing product records.

**How to run:**

```powershell
cd set2/n6-middleware
node index.js
```

**Middleware Features:**

- **Logger Middleware** – Records the HTTP method, requested URL, and date/time of incoming requests.
- **JSON Middleware** – Sets the response Content-Type header to `application/json`.
- **API Testing** – Tests the API endpoints using Postman.

**API Endpoints:**

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Retrieve all products |
| GET | `/api/products/:id` | Retrieve a specific product |
| POST | `/api/products` | Add a new product |
| PUT | `/api/products/:id` | Update an existing product |
| DELETE | `/api/products/:id` | Delete a product |

**Screenshots:**

**1. GET – All Products**

![N6 GET All](set2/n6-middleware/screenshots/Get%20all.png)

**2. GET – Specific Product**

![N6 GET Specific](set2/n6-middleware/screenshots/Get%20specific%20product.png)

**3. POST – Add Product**

![N6 POST](set2/n6-middleware/screenshots/post.png)

**4. PUT – Update Product**

![N6 PUT](set2/n6-middleware/screenshots/put.png)

**5. DELETE – Remove Product**

![N6 DELETE](set2/n6-middleware/screenshots/Delete.png)

**6. Terminal Logger Output**

![N6 Terminal Logger](set2/n6-middleware/screenshots/Terminal%20running.png)

---

## N6 – Written Answer

The written answer for N6 is provided in a separate document named `N6_Answers.pdf` or `N6_Answers.docx`.

It explains middleware, its purpose, and its role in the request-response cycle using the implemented logger middleware as an example.

