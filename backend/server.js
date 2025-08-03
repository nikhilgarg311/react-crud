//required imports
const express= require('express');
const mongoose= require('mongoose');
const cors= require('cors');
require('dotenv').config();


const app = express();
const PORT= process.env.PORT||5000


app.use(cors());
app.use(express.json());

//setting up mongo connection
mongoose.connect(process.env.MONGO_URI,{useNewUrlParser: true, useUnifiedTopology:true})
.then(()=> console.log("Mongo DataBase Connected"))
.catch((error)=>{console.log(`Error occured while connecting to db: ${error}`)})

//creating schema
const userSchema= new mongoose.Schema({
    name: String,
    email: String
})

const User = mongoose.model('User',userSchema);

//creating APIs

//API to create a user
app.post('/users',async(req,res)=>{
   const user= new User({name:req.name,email:req.email});
    await user.save();
    res.json(user);
})

//API to fetch all users
app.get('/users',async(req,res)=>{
    const users= await User.find();
    res.json(users);
})

//API to update user
app.put('/users/:id',async(req,res)=>{
    const user= await User.findOneAndUpdate(req.params.id, {name: req.body.name,email: req.body.email},{new:true});
    res.json(user);
})

//API to delete a user
app.delete('users/:id',async(req,res)=>{
    await User.findOneAndDelete(req.params.id);
    res.json({message: "User Deleted"});
})

app.listen(PORT,()=>{console.log(`Server is running on port:${PORT}`)});


