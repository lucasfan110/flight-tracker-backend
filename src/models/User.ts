import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const DEFAULT_USER_FLIGHT_POINTS = 10000;

const userSchema = new mongoose.Schema(
    {
        firstName: {
            type: String,
            required: true,
        },
        lastName: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        password: {
            type: String,
            required: true,
            select: false,
        },
        flightPoints: {
            type: Number,
            default: DEFAULT_USER_FLIGHT_POINTS,
        },
        aircraftLicenseInventory: {
            type: [
                {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "AircraftLicense",
                },
            ],
            default: [],
        },
        currentLicense: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "AircraftLicense",
        },
        unlockedContinents: {
            type: [
                {
                    type: String,
                    enum: [
                        "north-america",
                        "south-america",
                        "europe",
                        "africa",
                        "oceania",
                        "asia",
                        "antarctica",
                    ],
                },
            ],
            default: ["north-america"],
        },
    },
    {
        methods: {
            async comparePassword(candidatePassword: string) {
                return await bcrypt.compare(candidatePassword, this.password);
            },
        },
    },
);

userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) {
        return next();
    }

    this.password = await bcrypt.hash(this.password, 12);
    next();
});

const User = mongoose.model("User", userSchema);
export default User;
