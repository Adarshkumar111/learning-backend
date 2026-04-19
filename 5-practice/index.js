
import express from "express";
// import fs from "fs";
import session from "express-session";
import cookieParser from "cookie-parser";

const app = express();
app.use(express.urlencoded({extended:true}));


// app.get('/',(req, res)=>{
//     res.sendFile('./index.html', {root: '.'});
// })

// app.post('/write',(req, res)=>{
//     const {filename, content}=req.body;
//     // console.log(req.body)
//     fs.writeFile(filename, content, (err)=>{
//         if(err) {

//             return res.send("Error writting file")
//         }
//         else{
//             res.send(`${filename} written successfully <button><a href="/read/${filename}">Read File</a></button>`);
            
//         }
            
//     })
// })

// app.get('/read/:filename', (req, res)=>{
//     const {filename}=req.params;
//     fs.readFile(filename, 'utf-8', (err, data)=>{
//         if(err){
//             return res.send("Error reading file");
//         }
//         else{
//             res.send(data);
//         }
//     })
// })

app.use(cookieParser());

// session middleware
app.use(
    session({
        secret: "mysecretkey",
        resave: false,
        saveUninitialized: true,
        cookie: { maxAge: 60000 }  // 1 minute
    })
);

// Serve login page
app.get("/", (req, res) => {
    res.sendFile("./index.html", { root: "." });
});

// LOGIN route
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    // simple demo credentials
    if (username === "abc" && password === "123") {
        req.session.user = username;      // store in session
        res.cookie("username", username); // store in cookie

        return res.redirect("/dashboard");
    }

    res.send("Invalid Credentials");
});

// Middleware to protect pages
function checkLogin(req, res, next) {
    if (req.session.user) next();
    else res.redirect("/");
}

// DASHBOARD (protected)
app.get("/dashboard", checkLogin, (req, res) => {
    res.send(`
        <h1>Welcome, ${req.session.user}</h1>
        <p>Your cookie: ${req.cookies.username}</p>
        <a href="/logout">Logout</a>
    `);
});

// LOGOUT
app.get("/logout", (req, res) => {
    req.session.destroy(() => {
        res.clearCookie("username");
        res.redirect("/");
    });
});

app.listen(3000, ()=>{
    console.log("Server is running on http://localhost:3000");
})