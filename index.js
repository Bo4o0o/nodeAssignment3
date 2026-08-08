// -------------------------
// 1 - Node Internals      |
// -------------------------
// 1 - 
// The Event Loop is the mechanism that allows Node.js to perform non-blocking I/O operations. 
// It continuously checks the Call Stack and the Event Queue, and when the Call Stack is empty, 
// it moves pending callback functions from the queue to the stack for execution.
// -------------------------
// 2 - 
// Libuv is a C library used by Node.js to provide asynchronous I/O operations. 
// It manages the Event Loop, Thread Pool, file system operations, networking, timers, and other asynchronous tasks across different operating systems.
// -------------------------
// 3 - 
// When an asynchronous operation (such as reading a file or making a network request) is called, Node.js 
// delegates it to Libuv or the operating system. While the operation is running, the main thread continues executing other code. 
// Once the operation completes, its callback is placed in the Event Queue, 
// and the Event Loop executes it when the Call Stack becomes empty.
// -------------------------
// 4 - 
// Call Stack: Stores and executes synchronous function calls.
// Event Queue: Holds callbacks from completed asynchronous operations waiting to be executed.
// Event Loop: Continuously checks the Call Stack and moves callbacks from the Event Queue to the Call Stack when it is empty.
// -------------------------
// 5 - 
// he Thread Pool is a group of worker threads managed by Libuv to handle tasks such as file system operations, DNS lookups, and cryptographic functions without blocking the main thread.
// The default thread pool size is 4 threads.
// You can change it by setting the UV_THREADPOOL_SIZE environment variable before starting your applicatio
// -------------------------
// --------------------------------------------------
// 2 - Simple CRUD Operations Using Express.js:      |
// --------------------------------------------------
// 1 - 
// const http = require("node:http");
// const fs = require("node:fs");
// const PORT = 8080;
// const server = http.createServer((request, response) => {
//     const { url, method } = request;
//     response.setHeader("Content-Type", "application/json");
//     if (url === "/user" && method === "POST") {
//         let body = "";
//         request.on("data", (chunk) => {
//             body += chunk.toString();
//         });
//         request.on("end", () => {
//             try {
//                 const data = JSON.parse(body);
//                 fs.readFile("users.json", "utf8", (err, fileData) => {
//                     let users = [];
//                     if (!err && fileData) {
//                         users = JSON.parse(fileData);
//                         const user = users.find((user) => user.email === data.email);
//                         if (user) {
//                                     response.writeHead(409);
//                                     return response.end(
//                                     JSON.stringify({
//                                         message: "User already exists"
//                                         })
//                                       );
//                                 }
//                     }
//                     users.push(data);
//                     fs.writeFile(
//                         "users.json",
//                         JSON.stringify(users, null, 2),
//                         (err) => {
//                             if (err) {
//                                 response.writeHead(404);
//                                 return response.end(
//                                     JSON.stringify({
//                                         message: "Error saving user"
//                                     })
//                                 );
//                             }
//                             response.writeHead(201);
//                             response.end(
//                                 JSON.stringify({
//                                     message: "User added successfully"
//                                 })
//                             );
//                         }
//                     );
//                 });
//             } catch (error) {
//                 response.writeHead(400);
//                 response.end(
//                     JSON.stringify({
//                         message: "Invalid JSON"
//                     })
//                 );
//             }
//         });
//     } else {
//         response.writeHead(404);
//         response.end(
//             JSON.stringify({
//                 message: "Route not found"
//             })
//         );
//     }
// });
// server.listen(PORT, () => {
//     console.log(`Server running on http://127.0.0.1:${PORT}`);
// });
// -------------------------
// 2-
// const http = require("node:http");
// const fs = require("node:fs");
// const PORT = 8080;
// const server = http.createServer((request, response) => {
//     const { pathname } = new URL(
//         request.url,
//         `http://${request.headers.host}`
//     );
//     response.setHeader("Content-Type", "application/json");
//     if (pathname.startsWith("/user/") && request.method === "PATCH") {
//         let body = "";
//         request.on("data", (chunk) => {
//             body += chunk.toString();
//         });
//         request.on("end", () => {
//             let updatedData;
//             try {
//                 updatedData = JSON.parse(body);
//             } catch (err) {
//                 response.writeHead(400);
//                 return response.end(
//                     JSON.stringify({
//                         message: "Invalid JSON"
//                     })
//                 );
//             }
//             const id = Number(pathname.split("/")[2]);
//             fs.readFile("users.json", "utf8", (err, fileData) => {
//                 if (err) {
//                     response.writeHead(500);
//                     return response.end(
//                         JSON.stringify({
//                             message: "Error reading file"
//                         })
//                     );
//                 }
//                 let users = JSON.parse(fileData);
//                 const user = users.find((user) => user.id === id);
//                 if (!user) {
//                     response.writeHead(404);
//                     return response.end(
//                         JSON.stringify({
//                             message: "User ID not found"
//                         })
//                     );
//                 }
//                 Object.assign(user, updatedData);
//                 fs.writeFile(
//                     "users.json",
//                     JSON.stringify(users, null, 2),
//                     (err) => {
//                         if (err) {
//                             response.writeHead(500);
//                             return response.end(
//                                 JSON.stringify({
//                                     message: "Error updating user"
//                                 })
//                             );
//                         }
//                         response.writeHead(200);
//                         response.end(
//                             JSON.stringify({
//                                 message: "User updated successfully",
//                                 user
//                             })
//                         );
//                     }
//                 );
//             });
//         });
//     } else {
//         response.writeHead(404);
//         response.end(
//             JSON.stringify({
//                 message: "Route not found"
//             })
//         );
//     }
// });
// server.listen(PORT, () => {
//     console.log(`Server running on http://127.0.0.1:${PORT}`);
// });
// -------------------------
// 3-
// const http = require("node:http");
// const fs = require("node:fs");
// const PORT = 8080;
// const server = http.createServer((request, response) => {
//     const { pathname } = new URL(
//         request.url,
//         `http://${request.headers.host}`
//     );
//     response.setHeader("Content-Type", "application/json");
//     if (pathname.startsWith("/user/") && request.method === "DELETE") {
//         const id = Number(pathname.split("/")[2]);
//         fs.readFile("users.json", "utf-8" , (err , data)=>{
//             if(err){
//                 console.log(err);
//                 return;
//             }
//             const users = JSON.parse(data);
//             const index = users.findIndex((user) => user.id === id);
//                 if (index === -1) {
//                     response.writeHead(404);
//                     return response.end(
//                         JSON.stringify({
//                             message: "User ID not found"
//                         })
//                     );
//                 }
//                 users.splice(index, 1);
//                 fs.writeFile(
//                     "users.json",
//                     JSON.stringify(users, null, 2),
//                     (err) => {
//                         if (err) {
//                             response.writeHead(500);
//                             return response.end(
//                                 JSON.stringify({
//                                     message: "Error deleting user"
//                                 })
//                             );
//                         }
//                         response.writeHead(200);
//                         response.end(
//                             JSON.stringify({
//                                 message: "User deleted successfully"
//                             })
//                         );
//                     }
//                 );
//         });
         
//     } else {
//         response.writeHead(404);
//         response.end(
//             JSON.stringify({
//                 message: "Route not found"
//             })
//         );
//     }
// });
// server.listen(PORT, () => {
//     console.log(`Server running on http://127.0.0.1:${PORT}`);
// });
// -------------------------
// 4 -
// const http = require("node:http");
// const fs = require("node:fs");
// const PORT = 8080;
// const server = http.createServer((request, response) => {
//     response.setHeader("Content-Type", "application/json");
//     const { searchParams, pathname } = new URL(
//         request.url,
//         `http://${request.headers.host}`
//     );
//     if (pathname === "/user/getByName" && request.method === "GET") {
//         const name = searchParams.get("name");
//         fs.readFile("users.json", "utf8", (err, data) => {
//             if (err) {
//                 response.writeHead(500);
//                 return response.end(
//                     JSON.stringify({
//                         message: "Error reading file"
//                     })
//                 );
//             }
//             const users = JSON.parse(data);
//             const user = users.find(
//                 (user) => user.name === name
//             );
//             if (!user) {
//                 response.writeHead(404);
//                 return response.end(
//                     JSON.stringify({
//                         message: "User name not found."
//                     })
//                 );
//             }
//             response.writeHead(200);
//             response.end(
//                 JSON.stringify(user)
//             );
//         });
//     } else {
//         response.writeHead(404);
//         response.end(
//             JSON.stringify({
//                 message: "Route not found"
//             })
//         );
//     }
// });
// server.listen(PORT, () => {
//     console.log(`Server running on http://127.0.0.1:${PORT}`);
// });
// -------------------------
// 5 -
// const http = require("node:http");
// const fs = require("node:fs");
// const PORT = 8080;
// const server = http.createServer((request, response) => {
//     response.setHeader("Content-Type", "application/json");
//     const {url , method } = request;
//     if(url === "/user" && method === "GET"){
//         fs.readFile("users.json" , "utf-8",(err , data)=>{
//             if(err){
//                 return;
//             }
//             const users = JSON.parse(data);
//             response.end(JSON.stringify({
//                     data : users
//                 }))
//         })
//     }else {
//         response.writeHead(404);
//         response.end(
//             JSON.stringify({
//                 message: "Route not found"
//             })
//         );
//     }
// });
// server.listen(PORT, () => {
//     console.log(`Server running on http://127.0.0.1:${PORT}`);
// });
// -------------------------
// 6 -
// const http = require("node:http");
// const fs = require("node:fs");
// const PORT = 8080;
// const server = http.createServer((request, response) => {
//     response.setHeader("Content-Type", "application/json");
//     const { searchParams, pathname } = new URL(
//         request.url,
//         `http://${request.headers.host}`
//     );
//     if (pathname === "/user/filter" && request.method === "GET") {
//         const minAge = Number(searchParams.get("minAge"));
//         fs.readFile("users.json", "utf8", (err, data) => {
//             if (err) {
//                 response.writeHead(500);
//                 return response.end(
//                     JSON.stringify({
//                         message: "Error reading file"
//                     })
//                 );
//             }
//             const users = JSON.parse(data);
//             const filteredUsers = users.filter(
//                 (user) => user.age >= minAge
//             );
//             if (filteredUsers.length === 0) {
//                 response.writeHead(404);
//                 return response.end(
//                     JSON.stringify({
//                         message: "no user found"
//                     })
//                 );
//             }
//             response.writeHead(200);
//             response.end(
//                 JSON.stringify(filteredUsers)
//             );
//         });
//     } else {
//         response.writeHead(404);
//         response.end(
//             JSON.stringify({
//                 message: "Route not found"
//             })
//         );
//     }
// });
// server.listen(PORT, () => {
//     console.log(`Server running on http://127.0.0.1:${PORT}`);
// });
// -------------------------
// 7 - 
// const http = require("node:http");
// const fs = require("node:fs");
// const PORT = 8080;
// const server = http.createServer((request, response) => {
//     response.setHeader("Content-Type", "application/json");
//     const { pathname } = new URL(
//         request.url,
//         `http://${request.headers.host}`
//     );
//     if (pathname.startsWith("/user/") && request.method === "GET") {
//         const id = Number(pathname.split("/")[2]);
//         fs.readFile("users.json", "utf8", (err, data) => {
//             if (err) {
//                 response.writeHead(500);
//                 return response.end(
//                     JSON.stringify({
//                         message: "Error reading file"
//                     })
//                 );
//             }
//             const users = JSON.parse(data);
//             const user = users.find((user) => user.id === id);
//             if (!user) {
//                 response.writeHead(404);
//                 return response.end(
//                     JSON.stringify({
//                         message: "User ID not found"
//                     })
//                 );
//             }
//             response.writeHead(200);
//             response.end(
//                 JSON.stringify({
//                     data: user
//                 })
//             );
//         });
//     } else {
//         response.writeHead(404);
//         response.end(
//             JSON.stringify({
//                 message: "Route not found"
//             })
//         );
//     }
// });
// server.listen(PORT, () => {
//     console.log(`Server running on http://127.0.0.1:${PORT}`);
// });