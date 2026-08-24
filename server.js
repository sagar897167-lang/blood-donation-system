const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());
app.use(express.static("public"));

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/bloodDonationDB")
    .then(() => {
        console.log("MongoDB connected");
    })
    .catch((error) => {
        console.log("MongoDB error:", error.message);
    });

// Donor Schema
const donorSchema = new mongoose.Schema({
    name: String,
    bloodGroup: String,
    phone: String,
    location: String,
    availability: String
});

const Donor = mongoose.model("Donor", donorSchema);

// Emergency Request Schema
const requestSchema = new mongoose.Schema({
    bloodGroup: String,
    quantity: String,
    patient: String,
    hospital: String,
    location: String,
    dateTime: String,
    description: String,
    contact: String,
    status: {
        type: String,
        default: "Active"
    }
});

const Request = mongoose.model("Request", requestSchema);


// REGISTER DONOR
app.post("/api/donors", async (req, res) => {
    try {
        const donor = new Donor(req.body);
        await donor.save();

        res.json({
            message: "Donor registered successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// GET DONORS
app.get("/api/donors", async (req, res) => {
    try {
        const donors = await Donor.find();
        res.json(donors);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// CREATE EMERGENCY REQUEST
app.post("/api/requests", async (req, res) => {
    try {
        const request = new Request(req.body);
        await request.save();

        res.json({
            message: "Emergency request created successfully",
            request: request
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// GET EMERGENCY REQUESTS
app.get("/api/requests", async (req, res) => {
    try {
        const requests = await Request.find();
        res.json(requests);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// MARK COMPLETED
app.put("/api/requests/:id", async (req, res) => {
    try {
        const request = await Request.findByIdAndUpdate(
            req.params.id,
            { status: "Completed" },
            { new: true }
        );

        res.json(request);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// START SERVER
app.listen(PORT, () => {
    console.log("Server running at http://localhost:5000");
});