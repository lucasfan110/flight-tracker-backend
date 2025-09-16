import express from "express";
import AppError from "./AppError";

const requireDevKey: express.Handler = (req, res, next) => {
    const devKey = req.headers["x-dev-api-key"];

    if (devKey && devKey === process.env.DEV_API_KEY) {
        return next();
    } else {
        throw new AppError("Invalid x-dev-api-key", 401);
    }
};

export default requireDevKey;
