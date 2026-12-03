
const Review = require("../models/review.model");

// Save AI review
module.exports.saveReview = async (req, res) => {
  try {
    const { code, review } = req.body;

    if (!code || !review) {
      return res.status(400).json({
        message: "Code and review are required"
      });
    }

    const newReview = await Review.create({
      userId: req.user.userId,
      code,
      review
    });

    res.status(201).json({
      message: "Review saved successfully",
      data: newReview
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to save review",
      error: error.message
    });
  }
};

// Get user's review history
module.exports.getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      userId: req.user.userId
    }).sort({ createdAt: -1 });

    res.status(200).json({
      message: "Review history fetched successfully",
      data: reviews
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch review history",
      error: error.message
    });
  }
};

 // Delete user's review
module.exports.deleteReview = async (req, res) => {
  try {
    const deletedReview = await Review.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.userId
    });

    if (!deletedReview) {
      return res.status(404).json({
        message: "Review not found"
      });
    }

    res.status(200).json({
      message: "Review deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to delete review",
      error: error.message
    });
  }
};
