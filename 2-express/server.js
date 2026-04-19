// import express from 'express'
// const app=express()

// app.get('/', (req, res)=>{
//     res.send("hello from express")
//     console.log("hello user")
    
// })

// app.listen(3000,()=>{
//     console.log("server running on port 3000")
// })


// filename: index.js
import express from 'express';
import { body, validationResult } from 'express-validator';

const app = express();
app.use(express.json()); // Parse JSON bodies

// ✅ Registration route with validation
app.post('/register', [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Enter a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')
], (req, res) => {

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    // If validation fails, return errors
    return res.status(400).json({ errors: errors.array() });
  }

  // If validation passes
  res.json({
    message: 'User registered successfully',
    data: req.body,
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
