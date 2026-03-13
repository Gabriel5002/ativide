const express = require("express");
const http = require("http");
const WebSocket = require("ws");

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

app.use(express.static("public"));

let clients = [];

wss.on("connection", (ws) => {
    clients.push(ws);
    console.log("Novo cliente conectado");

    ws.on("message", (message) => {
        console.log("Mensagem:", message.toString());

        // Broadcast para todos
        clients.forEach(client => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(message.toString());
            }
        });
    });

    ws.on("close", () => {
        console.log("Cliente desconectado");
        clients = clients.filter(client => client !== ws);
    });
});

server.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});