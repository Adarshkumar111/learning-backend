import express from 'express'

const app =express()


app.get('/home/:id', (req, res)=>{
    const id=req.params.id
    res.send(`Hello, Express! ${id}`)
    
})


app.listen(3000, ()=>{
    console.log('Server is running on port 3000')
})