const express = require("express");
const app = express();
const mongoose = require("mongoose");
const port = 8080;
const Listing = require("./models/listing.js");

const MONGO_URL = 'mongodb://127.0.0.1:27017/Waynest';

main()
.then(() => {
    console.log("Connected to DB");
})
.catch((err) => {
    console.log(err);
});


async function main() {
    await mongoose.connect(MONGO_URL);
}

app.get("/", (req, res) => {
    res.send("I am the root");
});

app.get("/testListing", async (req, res) => {
    let sampleListing = new Listing({
    title: "New Villa",
    description: "By sea shore",
    price: 50000,
    location: "Gao",
    country: "India",
    });
    await sampleListing.save();
    console.log("sample was saved");
    res.send("successful testing");
});

app.listen(port, () => {
    console.log(`Server listening to port: ${port}`);
});