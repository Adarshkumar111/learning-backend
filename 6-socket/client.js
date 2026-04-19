import net from 'net';

const client =net.createConnection({port:3000},()=>{
    console.log("Connected to server");
    client.write("Hello server from client");
})

client.on("data",(data)=>{
    console.log(`Received from server: ${data.toString()}`);
    client.end();
})
