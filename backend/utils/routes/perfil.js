const express = require("express");
const router = express.Router();
const { verify } = require("jsonwebtoken");

const secretKey = process.env.SECRET_KEY || "jwt-secret-key";

router.get("/", (req, res) => {
    const { token } = req.cookies;
    if (!token) {
        return res.status(401).json({ error: "No se proporcionó token" });
    }

    try {
        const user = verify(token, secretKey);
        console.log(user);
        return res.json({ user });
    } catch (err) {
        return res.status(401).json({ error: "Token inválido o expirado" });
    }
});

module.exports = router;
