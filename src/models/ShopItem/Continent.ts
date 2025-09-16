import mongoose from "mongoose";
import ShopItem from "./index";

const continentSchema = new mongoose.Schema({
    continentCode: {
        type: String,
        required: true,
        enum: ["NA", "SA", "EU", "AF", "OC", "AS"],
    },
});

const Continent = ShopItem.discriminator("Continent", continentSchema);
export default Continent;
