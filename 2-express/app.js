const fs = require('fs');
const http = require('http');

const sampledata = {
    name: "adarsh",
    roll: "18"
};

http.createServer((req, res) => {
    console.log("server created");

    fs.writeFile('data.json', JSON.stringify(sampledata), (err) => {
        if (err) {
            console.error(err);
            
            res.end("Error writing file");
        } else {
            
            // res.end("Sample data written to data.json");
        }
    });
    fs.readFile('data.json','utf8',(err, data)=>{
        if(err){
            console.log("read file error")
        }
        else{
            console.log("read file sucessful")
            console.log(data)
            if(req.url=="/readfile"){
            res.write(data)
            res.end(data)
            }
            else{
                res.write("invalid url")
                res.end()
            }
        }
    })
}).listen(3000, () => {
    console.log("Server running on port 3000");
});
