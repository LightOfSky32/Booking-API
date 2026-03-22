const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");
dotenv.config();

const connectDatabase = require("./src/config/db");
const authRoutes = require("./src/routes/auth.routes");
const bookingRoutes = require("./src/routes/booking.routes");
const { errorHandler } = require("./src/middleware/errorHandler")
connectDatabase();

const app = express();
const port = process.env.PORT || 5000 //for fallback reasons
app.use(express.json());
app.use(morgan("dev"));
app.use(express.urlencoded({ extended: true })); /* */


app.get("/", (req, res) => {
    res.send("Welcome to the Booking Api");
});

app.use("/api/auth", authRoutes);
app.use("/api/booking", bookingRoutes);

//for unknown routes or wrong routes
app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

app.use(errorHandler);

app.listen(port, () => {
    console.log(`Server is  running on port ${port}`);
});