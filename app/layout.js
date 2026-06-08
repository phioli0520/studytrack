import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "StudyTrack — Student Assignment Planner",
  description: "Track your assignments, deadlines, and progress across every subject.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-gray-200 py-6 text-center text-sm text-gray-500">
          StudyTrack · Assignment 4 · Introduction to AI Programming · 2026 Spring
        </footer>
      </body>
    </html>
  );
}
