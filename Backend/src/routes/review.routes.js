
const express = require("express");
const router = express.Router();

const reviewController = require("../controllers/review.controller");
const { authMiddleware } = require("../middleware/auth.middleware");

// Save Review API
router.post(
  "/save",
  authMiddleware,
  reviewController.saveReview
);
// Get Review History API
router.get(
  "/history",
  authMiddleware,
  reviewController.getReviews
);


// Delete Review API
router.delete(
  "/:id",
  authMiddleware,
  reviewController.deleteReview
);

module.exports = router;
