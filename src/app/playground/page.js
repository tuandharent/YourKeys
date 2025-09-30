"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "../api-keys/Sidebar";

export default function PlaygroundPage() {
  const [apiKey, setApiKey] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!apiKey.trim()) {
      return;
    }
    
    setIsLoading(true);
    
    try {
      // After submit, redirect to protected page with API key via query param
      router.push(`/protected?key=${encodeURIComponent(apiKey)}`);
    } catch (error) {
      console.error("Error:", error);
      setIsLoading(false);
    }
  };

  return (
    <div className="flex bg-neutral-50">
      <Sidebar />
      <div className="ml-60 flex-1 p-6">
        {/* Navigation bar */}
        <div className="mb-4 flex items-center text-sm text-gray-500">
          <span>Pages</span>
          <span className="mx-2">/</span>
          <span>API Playground</span>
        </div>

        {/* Page title */}
        <h1 className="text-3xl font-bold mb-6">API Playground</h1>

        <div className="max-w-2xl mx-auto bg-white rounded-lg border border-gray-200 shadow-md p-8">
          <h2 className="text-xl font-semibold mb-6">Enter Your API Key</h2>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label htmlFor="apiKey" className="block text-sm font-medium text-gray-700 mb-2">
                API Key
              </label>
              <input
                type="text"
                id="apiKey"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter your API key here..."
                required
              />
              <p className="mt-2 text-sm text-gray-500">
                Enter your API key to validate and access protected resources.
              </p>
            </div>

            <button
              type="submit"
              className={`w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium rounded-md flex items-center justify-center transition-all duration-300 ${
                isLoading ? "opacity-70 cursor-not-allowed" : ""
              }`}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </>
              ) : (
                "Validate API Key"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
} 