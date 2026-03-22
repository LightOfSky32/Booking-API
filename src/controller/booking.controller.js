const Booking = require("../models/booking.model");
const { bookingSchema } = require("../validators/booking.validator");

class BookingController {

    async createBooking(req, res, next) {
        try {
            const parsed = bookingSchema.parse(req.body);
            const bookingDate = new Date(parsed.dateTime);

            // here we check for conflicts in booking and time
            const existingBooking = await Booking.findOne({
                service: parsed.service,
                dateTime: bookingDate
            });

            if (existingBooking) {
                return res.status(409).json({
                    message: "This time slot is already booked for this service"
                });
            }

            const booking = await Booking.create({
                ...parsed,
                dateTime: bookingDate,
                user: req.user.userId
            });

            res.status(201).json(booking);
        } catch (error) {
            next(error);
        }
    };

    async getBookings(req, res, next) {
        try {
            const page = parseInt(req.query.page) || 1;
            const limit = 5;

            const filter = { user: req.user.userId };

            const [bookings, total] = await Promise.all([
                Booking.find(filter)
                    .skip((page - 1) * limit)
                    .limit(limit)
                    .sort({ dateTime: -1 }),
                Booking.countDocuments(filter),
            ]);

            res.json({
                page,
                totalPages: Math.ceil(total / limit),
                total,
                data: bookings
            });
        } catch (error) {
            next(error);
        }
    };

    async getSingleBooking(req, res, next) {
        try {
            const booking = await Booking.findOne({
                _id: req.params.id,
                user: req.user.userId
            });

            if (!booking) {
                return res.status(404).json({ message: "Not found" });
            }

            res.json(booking);
        } catch (error) {
            next(error);
        }
    };
    //this is a bonus and is admin specific, can view every single booking available in the database

    async getAllBookings(req, res, next) {
        try {
            const page = parseInt(req.query.page) || 1;
            const limit = 10;

            const [bookings, total] = await Promise.all([
                Booking.find()
                    .populate("user", "name email") // this adds user info
                    .skip((page - 1) * limit)
                    .limit(limit)
                    .sort({ dateTime: -1 }),
                Booking.countDocuments(),
            ]);

            return res.json({
                page,
                totalPages: Math.ceil(total / limit),
                total,
                data: bookings,
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new BookingController();