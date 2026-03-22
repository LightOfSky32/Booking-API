const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    service: {
        type: String,
        required: true
    },
    dateTime: {
        type: Date,
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    
}, { timestamps: true });

//prevents duplicates at db level

bookingSchema.index({ service: 1, dateTime: 1 }, { unique: true });


module.exports = mongoose.model("Booking", bookingSchema);