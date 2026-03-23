import express from "express";

import cookieParser from "cookie-parser";

// import routes
import authRoutes from "./routes/authRoutes.js"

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

// auth routes
app.use('/auth', authRoutes)

export default app;
