const { z } = require("zod");

const bookingSchema = z.object({
    name: z.string().min(3, "Name is required"),
    service: z.string().min(1, "Service is required"),
    dateTime: z.string().datetime("Invalid date format. Use ISO 8601."),
}).refine((data) => {
    return new Date(data.dateTime) > new Date();
}, {
    message: "Booking date must be in the future",
    path: ["dateTime"]
});

module.exports = { bookingSchema };