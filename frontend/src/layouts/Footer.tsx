/**
 * Site-wide footer with quick links and social icons.
 */

import { Link } from "react-router-dom";
import { FiFacebook, FiInstagram, FiTwitter, FiYoutube } from "react-icons/fi";

export function Footer() {
  return (
    <footer className="border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-white font-display font-bold">
                T
              </span>
              <span className="font-display text-lg font-bold text-gray-900 dark:text-white">
                TempleCrowdAI
              </span>
            </div>
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              AI-powered temple discovery, crowd prediction, and management platform.
            </p>
            <div className="mt-4 flex gap-3 text-gray-400">
              <FiFacebook size={18} className="cursor-pointer hover:text-primary-600" />
              <FiInstagram size={18} className="cursor-pointer hover:text-primary-600" />
              <FiTwitter size={18} className="cursor-pointer hover:text-primary-600" />
              <FiYoutube size={18} className="cursor-pointer hover:text-primary-600" />
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Explore</h4>
            <ul className="mt-3 space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li><Link to="/temples" className="hover:text-primary-600">All Temples</Link></li>
              <li><Link to="/ai/recommendations" className="hover:text-primary-600">Recommendations</Link></li>
              <li><Link to="/ai/crowd-prediction" className="hover:text-primary-600">Crowd Prediction</Link></li>
              <li><Link to="/ai/parking-prediction" className="hover:text-primary-600">Parking Prediction</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100">For Temples</h4>
            <ul className="mt-3 space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li><Link to="/temples/register" className="hover:text-primary-600">Register Your Temple</Link></li>
              <li><Link to="/signup" className="hover:text-primary-600">Create Owner Account</Link></li>
              <li><Link to="/dashboard" className="hover:text-primary-600">Owner Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Support</h4>
            <ul className="mt-3 space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li><a href="#contact" className="hover:text-primary-600">Contact Us</a></li>
              <li><Link to="/login" className="hover:text-primary-600">Login</Link></li>
              <li><Link to="/signup" className="hover:text-primary-600">Sign Up</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-100 dark:border-gray-800 pt-6 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} TempleCrowdAI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
