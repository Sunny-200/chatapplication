import { Server } from 'socket.io'

let io;

export const initializeSocket = (httpServer) => {
    io = new Server(httpServer, {
        cors: {
            origin: 'http://localhost:5173',
            methods: ['GET', 'POST'],
        }
    });

    io.on("connection", (socket) => {
        console.log("A user connected with socket Id : ", socket.id)

        // group of sockets, you can use this to publish messages in the chat
        socket.on('join_chat', (chatId) => {
            socket.join(chatId)
            console.log(`User with socket id : ${socket.id} has joined the ${chatId}`)
        })
    });

    return io;
}

export const getIO = () => {
    if(!io) {
        throw new Error("Socket is not initialzed yet");
    }
    return io;
}