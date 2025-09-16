import express from "express";
import ShopItem from "../models/ShopItem";
import requireDevKey from "../utils/requireDevKey";
import requireAuth from "../utils/requireAuth";
import User from "../models/User";
import AircraftLicense from "../models/ShopItem/AircraftLicense";
import Continent from "../models/ShopItem/Continent";

const shopRoutes = express.Router();

shopRoutes.get("/", async (req, res) => {
    const shopItems = await ShopItem.find();

    res.status(200).json({
        status: "success",
        data: {
            shopItems,
        },
    });
});

shopRoutes.post("/purchase/:itemId", requireAuth, async (req, res) => {
    // Get the shop item
    const shopItem = await ShopItem.findById(req.params.itemId);

    if (!shopItem) {
        return res.status(404).json({
            status: "error",
            message: "Shop item not found",
        });
    }

    // Get the user
    const user = await User.findById(req.userId);

    if (!user) {
        return res.status(404).json({
            status: "error",
            message: "User not found",
        });
    }

    // Check if the user has enough flight points
    if (user.flightPoints < shopItem.cost) {
        return res.status(400).json({
            status: "error",
            message: "User does not have enough flight points!",
        });
    }

    switch (shopItem.category) {
        case "AircraftLicense":
            user.aircraftLicenseInventory.push(shopItem._id);
            break;
        case "Continent": {
            const continent = Continent.hydrate(shopItem);

            if (user.unlockedContinents.includes(continent.continentCode)) {
                return res.status(403).json({
                    status: "error",
                    message: `${continent.continentCode} is already unlocked!`,
                });
            }

            user.unlockedContinents.push(continent.continentCode);

            break;
        }
    }

    // Deduct the flight points and add shop item id to inventory
    user.flightPoints -= shopItem.cost;

    // Save the user
    await user.save();

    res.status(200).json({
        status: "success",
    });
});

shopRoutes.post("/:category", requireDevKey, async (req, res) => {
    let shopItem: any;

    switch (req.params.category) {
        case "aircraft-license":
            shopItem = await AircraftLicense.create({ ...req.body });
            break;
        case "continent":
            shopItem = await Continent.create({ ...req.body });
            break;
    }

    res.status(201).json({
        status: "success",
        data: {
            shopItem,
        },
    });
});

export default shopRoutes;
