const jwt = require("jsonwebtoken");
const userSchema = require("../schemas/userModel");

const authMiddleware = async (req, res, next) => {
  try {
    const authorizationHeader = req.headers.authorization;

    if (!authorizationHeader || !authorizationHeader.startsWith("Bearer ")) {
      return res.status(401).send({
        message: "Authorization header missing",
        success: false,
      });
    }

    const token = authorizationHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_KEY);

    const user = await userSchema.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).send({
        message: "User not found",
        success: false,
      });
    }

    req.user = user;
    req.body.userId = user._id;

    next();
  } catch (error) {
    console.log(error);
    return res.status(401).send({
      message: "Token is not valid",
      success: false,
    });
  }
};

module.exports = authMiddleware;
