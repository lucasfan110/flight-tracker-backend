import express from "express";
import requireAuth from "../utils/requireAuth";
import User from "../models/User";

const taskRoutes = express.Router();

taskRoutes.post("/generate", requireAuth, async (req, res) => {
    const user = await User.findById(req.userId)
        .populate("currentLicense", "name maxRange")
        .exec();

    if (!user) {
        return res.status(404).json({
            status: "error",
            message: "User does not exist!",
        });
    }

    res.send(user.currentLicense);
});

export default taskRoutes;
