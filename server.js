import express from 'express' ;
import dotenv from "dotenv";
import bruxosRoutes from './src/routes/bruxosRoutes.js'


const app = express();
app.use (express.json());

const serverPort= 3000;

app.get("/", (req, res) => {
    res.send ("Servidor funcionando🚀 !") ;
});

app.use ('/bruxos', bruxosRoutes)


app.listen(serverPort, () => {
    console.log (`Servidor funcionando🚀 ! http://localhost:${serverPort}`)
});