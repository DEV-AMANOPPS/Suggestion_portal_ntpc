const express = require("express");
const {
  createSuggestion,
  getMySuggestions,
  getSuggestionById,
  updateSuggestion,
  deleteSuggestion,
} = require("../controllers/suggestionController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.use(protect);

router.post("/", createSuggestion);
router.get("/mine", getMySuggestions);
router.get("/:id", getSuggestionById);
router.put("/:id", updateSuggestion);
router.delete("/:id", deleteSuggestion);

module.exports = router;
