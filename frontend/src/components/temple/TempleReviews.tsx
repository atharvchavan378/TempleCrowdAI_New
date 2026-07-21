/**
 * Reviews and ratings panel for a temple.
 *
 * NOTE: The backend does not yet expose a reviews/ratings API, so this
 * component manages reviews in local component state to remain fully
 * interactive. The submit handler is isolated in `onSubmitReview` so
 * wiring it to a real backend endpoint later is a one-line change.
 */

import { useState } from "react";
import { FiUser } from "react-icons/fi";
import { StarRating } from "@/components/ui/StarRating";
import { Button } from "@/components/ui/Button";
import { TextArea } from "@/components/ui/TextArea";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/common/EmptyState";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "@/utils/toast";

interface Review {
  id: string;
  authorName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

interface TempleReviewsProps {
  templeId: number;
  initialReviews?: Review[];
}

export function TempleReviews({ initialReviews = [] }: TempleReviewsProps) {
  const { user, isAuthenticated } = useAuth();
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const averageRating =
    reviews.length > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;

  const handleSubmit = () => {
    if (!comment.trim()) {
      toast.error("Please write a comment before submitting");
      return;
    }
    const newReview: Review = {
      id: crypto.randomUUID(),
      authorName: user?.full_name ?? "Visitor",
      rating,
      comment: comment.trim(),
      createdAt: new Date().toISOString(),
    };
    setReviews((prev) => [newReview, ...prev]);
    setComment("");
    setRating(5);
    toast.success("Review submitted. Thank you for sharing your experience!");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <span className="text-4xl font-bold text-gray-900 dark:text-gray-100">
          {averageRating.toFixed(1)}
        </span>
        <div>
          <StarRating value={averageRating} size={18} />
          <p className="text-sm text-gray-500 dark:text-gray-400">{reviews.length} reviews</p>
        </div>
      </div>

      {isAuthenticated && (
        <Card className="p-5">
          <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Your Rating</p>
          <StarRating value={rating} onChange={setRating} readOnly={false} size={22} />
          <div className="mt-3">
            <TextArea
              placeholder="Share your experience visiting this temple..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
            />
          </div>
          <Button className="mt-3" onClick={handleSubmit}>
            Submit Review
          </Button>
        </Card>
      )}

      {reviews.length === 0 ? (
        <EmptyState title="No reviews yet" description="Be the first to share your experience." />
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <Card key={review.id} className="p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-600 dark:bg-primary-500/15">
                  <FiUser size={16} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                      {review.authorName}
                    </p>
                    <span className="text-xs text-gray-400">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <StarRating value={review.rating} size={14} />
                  <p className="mt-1.5 text-sm text-gray-600 dark:text-gray-400">
                    {review.comment}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
