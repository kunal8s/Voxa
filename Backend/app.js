import express from "express";
import morgan  from "morgan";
import connect from "./db/db.js";
import userRoutes from './routes/user.routes.js'

connect();
const app = express();

app.use(morgan('dev'));
app.use(express.json());  //This line allows Express to read JSON data coming from the client.
app.use(express.urlencoded({extended:true})); //This allows Express to read form data (usually from HTML forms).

app.use('/users',userRoutes);

app.get('/',(req,res)=>{
    res.send("Hello world")
});

export default app; // herewe wont listen we will listen that on server.js 
// becassue we are going to use socket io and using with http server making it easy so we do on server
