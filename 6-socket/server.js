// import net from 'net';

// const server = net.createServer((socket)=>{
//     console.log("Client connected");
//     socket.write("Hello client")
//     socket.on("data",(data)=>{
//         console.log(`Received from client: ${data.toString()}`);
//     })  
//     socket.on("end",()=>{
//         console.log("Client disconnected");
    
//     })
// })

// server.listen(3000,()=>{
//     console.log("Server listening on port 3000");
// })


import express from 'express';
import http from 'http';
import path from 'path';


const app = express();
app.use(express.static(path.resolve("./data")))
const server = http.createServer(app);

app.get('/', (req, res) => {
  res.sendFile("/data/index.html");
});


app.listen(3000, () => {
  console.log('Server listening on port 3000');
});