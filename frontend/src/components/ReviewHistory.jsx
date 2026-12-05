
import { useEffect, useState } from "react";
import axios from "axios";

function ReviewHistory() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Review History
  const fetchReviews = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/reviews/history`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setReviews(response.data.data);
    } catch (error) {
      console.error("Failed to fetch reviews:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // Delete Review
  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `${import.meta.env.VITE_API_URL}/api/reviews/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setReviews((prev) =>
        prev.filter((item) => item._id !== id)
      );

      alert("Review deleted successfully!");

    } catch (error) {
      console.error("Delete failed:", error);
      alert(error.response?.data?.message || "Failed to delete review");
    }
  };

  if (loading) {
    return <p className="text-gray-400">Loading history...</p>;
  }

  return (
    <div className="mt-8 rounded-2xl border border-[#35483D] bg-[#111A18] p-6">
      <h2 className="mb-5 text-xl font-bold text-white">
        Review History
      </h2>

      {reviews.length === 0 ? (
        <p className="text-gray-400">No reviews found yet.</p>
      ) : (
        <div className="space-y-4">
          {reviews.map((item) => (
            <div
              key={item._id}
              className="rounded-lg border border-[#35483D] p-4"
            >
              <p className="mb-2 text-xs text-gray-400">
                {new Date(item.createdAt).toLocaleString()}
              </p>

              <button
                onClick={() => handleDelete(item._id)}
                className="mb-3 rounded-lg border border-red-500 px-3 py-1 text-xs text-red-400 hover:bg-red-500 hover:text-white transition"
              >
                Delete
              </button>

              <p className="mb-3 text-sm text-green-400">
                Submitted Code:
              </p>

              <pre className="overflow-x-auto rounded-lg bg-[#0B1716] p-3 text-xs text-gray-300">
                {item.code}
              </pre>

              <p className="mb-2 mt-4 text-sm text-green-400">
                AI Review:
              </p>

              <p className="whitespace-pre-wrap text-sm text-gray-300">
                {item.review}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ReviewHistory;
