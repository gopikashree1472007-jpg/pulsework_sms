// import dns from "node:dns";
//dns.setServers(["8.8.8.8","8.8.4.4"]);
import {createServer} from "node:http";
import {Server} from "socket.io";
import dotenv from "dotenv";
dotenv.config();
import app from "./app.js";
import connectDB from "./config/db.js";
import socketAuth from "./middleware/socketAuth.js";

const PORT = process.env.PORT || 5000;
const server = createServer(app);



// Attach Socket.io to the HTTP server
const io = new Server(server, {
    cors: {
        origin: process.env.CLIENT_URL,
        credentials: true
    }
});
io.use(socketAuth);

// When frontend connects
io.on("connection", (socket) => {
    console.log("User connected:",socket.id);

    // When frontend disconnects
    socket.on("disconnect",() => {
        console.log("User disconnected");
    });
});


async function startServer() {
    await connectDB();
    server.listen(PORT,"0.0.0.0", () => {
        console.log(`Server is running on port ${PORT}`);
    });
}
startServer();