const Suggestion = require("../models/Suggestion");

// @route POST /api/suggestions
const createSuggestion = async (req, res, next) => {
  try {
    const {
      title,
      category,
      problemStatement,
      proposedSolution,
      expectedImpact,
      expectedBenefits,
      estimatedSavings,
      priority,
    } = req.body;

    if (!title || !category || !problemStatement || !proposedSolution || !expectedImpact || !expectedBenefits) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields.",
      });
    }

    const suggestion = await Suggestion.create({
      title,
      category,
      problemStatement,
      proposedSolution,
      expectedImpact,
      expectedBenefits,
      estimatedSavings,
      priority: priority || "Medium",
      submittedBy: req.user._id,
      statusHistory: [
        {
          status: "Pending",
          remark: "Suggestion submitted.",
          changedBy: req.user._id,
          changedByName: req.user.name,
        },
      ],
    });

    res.status(201).json({ success: true, message: "Suggestion submitted successfully.", suggestion });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/suggestions/mine
const getMySuggestions = async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = { submittedBy: req.user._id };
    if (status && status !== "All") filter.status = status;

    const suggestions = await Suggestion.find(filter).sort({ createdAt: -1 });

    const stats = await Suggestion.aggregate([
      { $match: { submittedBy: req.user._id } },
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    res.status(200).json({ success: true, suggestions, stats });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/suggestions/:id
const getSuggestionById = async (req, res, next) => {
  try {
    const suggestion = await Suggestion.findById(req.params.id)
      .populate("submittedBy", "name employeeId department plant")
      .populate("reviewedBy", "name employeeId");

    if (!suggestion) {
      return res.status(404).json({ success: false, message: "Suggestion not found." });
    }

    const isOwner = suggestion.submittedBy._id.toString() === req.user._id.toString();
    if (req.user.role !== "admin" && !isOwner) {
      return res.status(403).json({ success: false, message: "You cannot view this suggestion." });
    }

    res.status(200).json({ success: true, suggestion });
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/suggestions/:id  (only owner, only while Pending)
const updateSuggestion = async (req, res, next) => {
  try {
    const suggestion = await Suggestion.findById(req.params.id);
    if (!suggestion) {
      return res.status(404).json({ success: false, message: "Suggestion not found." });
    }
    if (suggestion.submittedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "You cannot edit this suggestion." });
    }
    if (suggestion.status !== "Pending") {
      return res.status(400).json({
        success: false,
        message: "Only suggestions still Pending review can be edited.",
      });
    }

    const editableFields = [
      "title",
      "category",
      "problemStatement",
      "proposedSolution",
      "expectedImpact",
      "expectedBenefits",
      "estimatedSavings",
      "priority",
    ];
    editableFields.forEach((field) => {
      if (req.body[field] !== undefined) suggestion[field] = req.body[field];
    });

    await suggestion.save();
    res.status(200).json({ success: true, message: "Suggestion updated.", suggestion });
  } catch (error) {
    next(error);
  }
};

// @route DELETE /api/suggestions/:id (only owner, only while Pending)
const deleteSuggestion = async (req, res, next) => {
  try {
    const suggestion = await Suggestion.findById(req.params.id);
    if (!suggestion) {
      return res.status(404).json({ success: false, message: "Suggestion not found." });
    }
    if (suggestion.submittedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "You cannot delete this suggestion." });
    }
    if (suggestion.status !== "Pending") {
      return res.status(400).json({
        success: false,
        message: "Only suggestions still Pending review can be withdrawn.",
      });
    }

    await suggestion.deleteOne();
    res.status(200).json({ success: true, message: "Suggestion withdrawn." });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createSuggestion,
  getMySuggestions,
  getSuggestionById,
  updateSuggestion,
  deleteSuggestion,
};
