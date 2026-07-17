const express = require("express");
const {
  getAllSuggestions,
  getDashboardStats,
  updateSuggestionStatus,
} = require("../controllers/adminController");
const { protect, requireRole } = require("../middleware/auth");

const router = express.Router();

router.use(protect, requireRole("admin"));

router.get("/suggestions", getAllSuggestions);
router.get("/stats", getDashboardStats);
router.patch("/suggestions/:id/status", updateSuggestionStatus);

module.exports = router;
