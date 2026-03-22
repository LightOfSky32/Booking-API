const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

class AuthController {

    async register(req, res) {
        const { name, email, password } = req.body;
        try {
            if (!name || !email || !password) {
                return res.status(400).json({ message: "All fields are required" });
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                return res.status(400).json({ message: "Invalid email format" });
            }

            if (password.length < 6) {
                return res.status(400).json({ message: "Password must be at least 6 characters" });
            }

            const existingUser = await User.findOne({ email });
            if (existingUser) {
                return res.status(409).json({ message: "User already exists" });
            }

            //for safety and security reasons. normally  otp should also be created here
            const hashedPassword = await bcrypt.hash(password, 10);
    
            const newUser = await User.create({
                name,
                email,
                password: hashedPassword,
            });
            await newUser.save();

            return res.status(201).json({ message: "User created successfully", 
                user: {
                    id: newUser._id,
                    name: newUser.name,
                    email: newUser.email,
                    role: newUser.role,
                }, 
            });
        } catch (error) {
            console.error("Error during signup:", error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }

    async login(req, res) {
        const { email, password } = req.body;
        try {
            if (!email || !password) {
                return res.status(400).json({ message: "All fields are required" });
            }
            const user = await User.findOne({ email });
            if (!user) {
                return res.status(401).json({ message: "Invalid credentials" });
            }

            const comparePassword = await bcrypt.compare(password, user.password);
            if (!comparePassword) {
                return res.status(401).json({ message: "Invalid credentials" });
            }
            
            const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET, {
                expiresIn: "1h"
            });

            return res.status(200).json({ message: "Login successful", token });
        } catch (error) {
            console.error("Error during login:", error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }

    async getMe(req, res) {
        try {
            const user = await User.findById(req.user.userId).select("-password");
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }
            return res.status(200).json(user);
        } catch (error) {
            console.error("Error fetching user:", error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }

}

module.exports = new AuthController()