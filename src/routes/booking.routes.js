const express = require("express");
const router = express.Router();
const { isAuth, adminOnly } = require("../middleware/authMiddleware");
const bookingController = require("../controller/booking.controller");

router.post("/", isAuth, bookingController.createBooking);
router.get("/", isAuth, bookingController.getBookings);
router.get("/:id", isAuth, bookingController.getSingleBooking);

router.get("/admin/all", isAuth, adminOnly, bookingController.getAllBookings);
module.exports = router;