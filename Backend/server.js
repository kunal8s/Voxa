import 'dotenv/config'; // in es6 do this otherwise error facing

import http from "http";
import app from './app.js';
import { createServer } from "http2";

const port = process.env.PORT || 3000;

const server = http.createServer(app);

server.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});