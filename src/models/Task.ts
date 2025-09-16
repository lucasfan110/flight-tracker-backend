import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    /**
     * The departing airport ICAO
     */
    departingAirport: {
        type: String,
        required: true,
    },
    /**
     * The arrival airport ICAO
     */
    arrivalAirport: {
        type: String,
        required: true,
    },
    distance: {
        type: Number,
        required: true,
    },
    time: {
        type: Date,
        required: true,
    },
    passengerPercent: {
        type: Number,
        required: true,
    },
    flightNumber: {
        type: String,
        required: true,
    },
    aircraft: {
        type: String,
        required: true,
    },
    flightPoints: {
        type: Number,
        required: true,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
});

const Task = mongoose.model("Task", taskSchema);
export default Task;
