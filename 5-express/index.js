import express from 'express';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';

const app = express();
const PORT = 3000;
app.use(express.json());
app.use(morgan('dev'));
app.use(cookieParser());

app.get('/home', (req, res) => {
  const users={
    "user": "Adarsh",
    "rollno": "18"
  }
  setTimeout(() => {
    res.json(users)
  }, 2000);
});

function errorhandling(err, req, res, next){
    res.status(500).json({
        message: "try after some time",
        error: err.message
    });
}
app.get('/error', (req, res) => {
    const err = new Error();
    next(err)
});

app.use(errorhandling);

app.get("/setck",(req, res)=>{
    res.cookie("name", "Adarsh",
        {
            maxAge: 1000 * 60 * 60,
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            expires: new Date('2025-12-31T23:59:59'),
            signed: false
        }
    );
    res.send("cookie set");
})

app.get("/getck", (req, res)=>{
    const cookie = req.cookies;
    res.json(cookie);
})

app.get("/delck", (req, res)=>{
    res.clearCookie("name");
    res.send("cookie deleted");
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});