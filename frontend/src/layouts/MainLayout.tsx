/**
 * Layout for all public-facing pages: navbar, page content outlet,
 * footer, and the floating chatbot widget.
 */

import { Outlet } from "react-router-dom";
import { Navbar } from "@/layouts/Navbar";
import { Footer } from "@/layouts/Footer";
import { ChatbotWidget } from "@/components/chatbot/ChatbotWidget";

export function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-gray-950">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ChatbotWidget />
    </div>
  );
}
