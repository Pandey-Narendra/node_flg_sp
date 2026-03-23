import http from "http";
import dotenv from  "dotenv";
dotenv.config(); // env variables to process.env --> convert

import app from "./app.js";
import connectToDB from "./config/db.js";


const createServer = async ( ) => {
    await connectToDB();

    const server = http.createServer(app);

    server.listen(process.env.PORT || 5000, () => {
        console.log("Server Is Running On Port No: ", process.env.PORT)
    })
}

createServer()
.catch(err => {
    console.log(`Issue In Server Running On Port No: ${process.env.PORT} `, err)
    process.exit(1);
})