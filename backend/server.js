import express from "express";
import { WebSocketServer } from "ws";
const app = express();
const PORT = 3000;

const server = app.listen(PORT, ()=>{
    console.log("Server running on Port " + PORT);
})

const wss = new WebSocketServer({ server });

wss.on("connection", (socket, req) => {
    console.log("Client connected");

    socket.on("message", (data) => {
        console.log("Received binary of length: ", data.length);

        wss.clients.forEach((client) => {
            if(client !== socket && client.readyState === client.OPEN){
            client.send(data, {binary: true});
            }
        });
    });

    socket.on("close", ()=> {
        console.log("Client disconnected");
    })
})