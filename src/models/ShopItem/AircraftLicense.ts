import mongoose from "mongoose";
import ShopItem from "./index";

const aircraftLicenseSchema = new mongoose.Schema({
    /**
     * In Nautical Miles (nm)
     */
    maxRange: {
        type: Number,
        required: true,
    },

    /**
     * Size of the airplane, whether it can go to only large airports
     * or both medium & large airports
     */
    size: {
        type: String,
        required: true,
        enum: ["medium", "large"],
    },
});

const AircraftLicense = ShopItem.discriminator(
    "AircraftLicense",
    aircraftLicenseSchema,
);
export default AircraftLicense;
