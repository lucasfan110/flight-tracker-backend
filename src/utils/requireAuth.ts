import express from "express";
import AppError from "./AppError";
import jwt from "jsonwebtoken";
import JwtPayload from "../types/JwtPayload";
import User from "../models/User";

const requireAuth: express.Handler = async (req, res, next) => {
    if (!process.env.JWT_SECRET) {
        console.error("No JWT_SECRET in .env");
        process.exit(1);
    }

    const jwtToken = req.headers.authorization?.split(" ")[1];

    if (!jwtToken) {
        return next(new AppError("Invalid authorization token", 401));
    }

    // If token is invalid, this function automatically throws. No need to
    // try catch
    const payload = jwt.verify(jwtToken, process.env.JWT_SECRET) as JwtPayload;

    if (!payload.id) {
        return next(new AppError("Invalid payload in JWT token!", 422));
    }

    const user = await User.findById(payload.id);

    if (!user) {
        return next(new AppError("User does not exist!", 404));
    }

    req.userId = payload.id;
    next();
};

export default requireAuth;
