const mongoose = require("mongoose");

const STATUS_VALUES = [
  "Pending",
  "Under Review",
  "Approved",
  "Rejected",
  "Implemented",
];

const statusHistorySchema = new mongoose.Schema(
  {
    status: { type: String, enum: STATUS_VALUES, required: true },
    remark: { type: String, trim: true, default: "" },
    changedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    changedByName: { type: String, default: "" },
    changedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const suggestionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: 150,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: [
        "Safety",
        "Cost Reduction",
        "Process Improvement",
        "Environment",
        "Quality",
        "Technology & Automation",
        "Employee Welfare",
        "Other",
      ],
    },
    problemStatement: {
      type: String,
      required: [true, "Problem statement is required"],
      trim: true,
      maxlength: 3000,
    },
    proposedSolution: {
      type: String,
      required: [true, "Proposed solution is required"],
      trim: true,
      maxlength: 3000,
    },
    expectedImpact: {
      type: String,
      required: [true, "Expected impact is required"],
      trim: true,
      maxlength: 2000,
    },
    expectedBenefits: {
      type: String,
      required: [true, "Expected benefits are required"],
      trim: true,
      maxlength: 2000,
    },
    estimatedSavings: {
      type: String,
      trim: true,
      default: "",
    },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      default: "Medium",
    },
    status: {
      type: String,
      enum: STATUS_VALUES,
      default: "Pending",
    },
    submittedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    adminRemarks: {
      type: String,
      trim: true,
      default: "",
    },
    statusHistory: [statusHistorySchema],
  },
  { timestamps: true }
);

suggestionSchema.index({ status: 1, createdAt: -1 });
suggestionSchema.index({ submittedBy: 1, createdAt: -1 });

module.exports = mongoose.model("Suggestion", suggestionSchema);
module.exports.STATUS_VALUES = STATUS_VALUES;
