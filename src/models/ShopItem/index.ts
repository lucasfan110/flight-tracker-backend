import mongoose from "mongoose";

const shopItemSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        description: { type: String, required: true },
        imageUrl: { type: String, required: true },
        cost: { type: Number, required: true },
        category: {
            type: String,
            required: true,
            enum: ["AircraftLicense", "Continent"],
        },
    },
    {
        discriminatorKey: "category",
    },
);

const ShopItem = mongoose.model("ShopItem", shopItemSchema);
export default ShopItem;
