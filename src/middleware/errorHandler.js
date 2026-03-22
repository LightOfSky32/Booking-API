const errorHandler = (err, req, res, next) => {
    console.error(err);

    // for Zod validation
    if (err.name === "ZodError") {
        return res.status(400).json({
            message: "Validation error",
            errors: (err.errors || err.issues).map((e) => ({
                field: e.path.join("."),
                message: e.message,
            })),
        });
    }


    // for Mongodb duplicate error
    if (err.code === 11000) {
        return res.status(409).json({
            message: "This time slot is already booked"
        });
    }

    // Mongoose invalid ObjectId
    if (err.name === "CastError" && err.kind === "ObjectId") {
        return res.status(400).json({ message: "Invalid ID format" });
    }

    res.status(500).json({
        message: err.message || "Server error"
    });
};

module.exports ={ errorHandler }