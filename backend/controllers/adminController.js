const Suggestion = require("../models/Suggestion");
const { STATUS_VALUES } = require("../models/Suggestion");

// @route GET /api/admin/suggestions
const getAllSuggestions = async (req, res, next) => {
  try {
    const { status, category, priority, search, page = 1, limit = 10 } = req.query;
    const filter = {};
    if (status && status !== "All") filter.status = status;
    if (category && category !== "All") filter.category = category;
    if (priority && priority !== "All") filter.priority = priority;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { problemStatement: { $regex: search, $options: "i" } },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [suggestions, total] = await Promise.all([
      Suggestion.find(filter)
        .populate("submittedBy", "name employeeId department plant")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      Suggestion.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      suggestions,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/admin/stats
const getDashboardStats = async (req, res, next) => {
  try {
    const statusCounts = await Suggestion.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    const categoryCounts = await Suggestion.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } },
    ]);

    const total = await Suggestion.countDocuments();

    const statusMap = STATUS_VALUES.reduce((acc, s) => ({ ...acc, [s]: 0 }), {});
    statusCounts.forEach((s) => (statusMap[s._id] = s.count));

    const recent = await Suggestion.find()
      .populate("submittedBy", "name employeeId department")
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      total,
      statusCounts: statusMap,
      categoryCounts,
      recent,
    });
  } catch (error) {
    next(error);
  }
};

// @route PATCH /api/admin/suggestions/:id/status
const updateSuggestionStatus = async (req, res, next) => {
  try {
    const { status, remark } = req.body;

    if (!STATUS_VALUES.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status value." });
    }

    const suggestion = await Suggestion.findById(req.params.id);
    if (!suggestion) {
      return res.status(404).json({ success: false, message: "Suggestion not found." });
    }

    suggestion.status = status;
    suggestion.reviewedBy = req.user._id;
    suggestion.adminRemarks = remark || suggestion.adminRemarks;
    suggestion.statusHistory.push({
      status,
      remark: remark || "",
      changedBy: req.user._id,
      changedByName: req.user.name,
    });

    await suggestion.save();

    res.status(200).json({
      success: true,
      message: `Suggestion marked as ${status}.`,
      suggestion,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllSuggestions, getDashboardStats, updateSuggestionStatus };
