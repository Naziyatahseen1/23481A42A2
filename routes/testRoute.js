const express = require("express");
const router = express.Router();

const Log = require("../middleware/logger");

router.get("/", async (req, res) => {

  // INFO LOG
  await Log(
    "backend",
    "info",
    "route",
    "GET / route accessed"
  );

  try {

    const isAdmin = "true";

    // Simulate Error
    if (typeof isAdmin !== "boolean") {

      await Log(
        "backend",
        "error",
        "handler",
        "received string, expected bool"
      );

    }

    res.status(200).json({
      success: true,
      message: "Test Route Working"
    });

  } catch (err) {

    await Log(
      "backend",
      "fatal",
      "service",
      "Unexpected server crash"
    );

    res.status(500).json({
      success: false
    });
  }
});

module.exports = router;