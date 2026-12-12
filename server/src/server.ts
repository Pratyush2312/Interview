
import { Server } from "socket.io";
import { app } from "./app/app.js";
import { connectDB } from "./config/db.js";
import { createServer } from 'node:http';
import { socketAuthMiddleware } from "./middleware/socketAuth.middleware.js";
import { registerInterviewEvents } from "./sockets/interview.socket.js";
import { config } from "./config/config.js";
await connectDB();

const httpServer = createServer(app);
const io = new Server(httpServer, {
    cors: {
        origin: config.CLIENT_URL,
        credentials:true
    }
    
});

io.use(socketAuthMiddleware);

io.on('connection', (socket) => {
    console.log('Socket ID:', socket.id);
    console.log('User ID:', socket.data.user._id);
    registerInterviewEvents(socket);
    socket.on('disconnect', () => {
        console.log('Socket disconnected');
    });
});

httpServer.listen(3000, () => {
    console.log('Server running on port 3000');
});
