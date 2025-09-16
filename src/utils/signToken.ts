import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import JwtPayload from "../types/JwtPayload";

export default function signToken(id: mongoose.Types.ObjectId) {
    if (!process.env.JWT_SECRET) {
        console.error("Missing JWT_SECRET in .env!");
        return;
    }

    const payload: JwtPayload = { id: id.toString() };

    return jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: Number(process.env.JWT_EXPIRES_IN),
    });
}
