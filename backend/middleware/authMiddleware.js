import jwt from "jsonwebtoken";
import User from "../models/User.js";

const auth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json("No token provided");
    }

    // Expect format: Bearer <token>
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json("Invalid token format");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;

    // Get user role
    const user = await User.findById(req.userId);
    if (!user) return res.status(401).json("User not found");
    req.userRole = user.role;

    next();
  } catch (error) {
    console.error("JWT ERROR:", error.message);
    return res.status(401).json("Unauthorized");
  }
};

export default auth;
