/**
 * 404 Not Found page.
 */

import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-display text-6xl font-bold text-primary-600">404</p>
      <h1 className="mt-3 text-xl font-semibold text-gray-900 dark:text-white">Page not found</h1>
      <p className="mt-2 max-w-sm text-sm text-gray-500 dark:text-gray-400">
        The page you're looking for doesn't exist or may have been moved.
      </p>
      <Link to="/" className="mt-6">
        <Button>
          <FiArrowLeft size={16} /> Back to Home
        </Button>
      </Link>
    </div>
  );
}
