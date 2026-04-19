import express from 'express'
import {body, validationResult} from 'express-validator'

const app = express()

app.use(express.urlencoded({ extended: true }))
app.use(express.static("public"))
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Hello World from Express')
})

app.get('/adduser', (req, res) => {
  res.sendFile("form.html", { root: "public" })
})

app.post('/submit',[
    body("name")
    .trim()
    .notEmpty().withMessage("Name is required")
    .isLength({min:3}).withMessage("min 3 char required"),
    
    body("email")
    .trim()
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Invalid email")
    .normalizeEmail()
], (req, res) => {
  console.log(req.body)
  const { name, email } = req.body
  res.send(`User ${name} with email ${email} added successfully!`)
  
//   res.json({ message: `User ${name} with email ${email} added successfully!` } )
})



app.listen(3000, () => {
  console.log('Server running on port 3000')
})
