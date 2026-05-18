const express = require('express')
const app= express();
const connectDB = require('./db/db');
const authRoutes = require('./routes/authRoutes');
const questionRoutes = require('./routes/questionRoutes');



const cors = require('cors');
app.use(cors());
app.use(express.json());
connectDB();


app.use('/api/auth', authRoutes);
app.use('/api/questions', questionRoutes);
const PORT = 3000;

app.get('/',(req,res)=>{
    res.send('Hello World')
})

app.listen(PORT,()=>{
    console.log(`Server running on PORT${PORT}`);
})