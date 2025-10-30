import { useEffect } from "react";
import { useLocation } from "wouter";

/**
 * Home page - redirects to Landing page
 * This serves as the entry point for the application
 */
export default function Home() {
  const [, navigate] = useLocation();

  useEffect(() => {
    // Redirect to landing page on mount
    navigate("/landing");
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-primary">
      <div className="text-center">
        <div className="inline-block animate-spin">
          <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full" />
        </div>
        <p className="mt-4 text-white text-lg font-semibold">Loading...</p>
      </div>
    </div>
  );
}
