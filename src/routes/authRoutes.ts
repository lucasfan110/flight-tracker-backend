import express from "express";
import signToken from "../utils/signToken";
import User from "../models/User";
import AppError from "../utils/AppError";

const authRoutes = express.Router();

authRoutes.post("/log-in", async (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return next(new AppError("Please provide email and password", 400));
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await user.comparePassword(password))) {
        return next(new AppError("User not found", 401));
    }

    res.status(200).json({
        status: "success",
        token: signToken(user._id),
    });
});

authRoutes.post("/sign-up", async (req, res) => {
    const { firstName, lastName, email, password } = req.body;

    const user = await User.create({ firstName, lastName, email, password });

    res.status(201).json({
        status: "success",
        token: signToken(user._id),
        data: {
            user,
        },
    });
});

export default authRoutes;
