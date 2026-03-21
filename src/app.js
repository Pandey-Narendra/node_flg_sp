import express from "express";

import cookieParser from "cookie-parser";

const app = express(); // express application --> main application

// Middlewares
app.use(express.json());
app.use(cookieParser());

// Routes
app.get('/', (req, res) => {
    res.status(200).json({
        status: "ok"
    });
});


export default app;
