import React from "react";

export default function TailwindTest() {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full mx-4">
          <h1 className="text-3xl font-bold text-gray-800 mb-4 text-center">
            🎨 Tailwind Test
          </h1>
          
          <div className="space-y-4">
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              <strong>Red Alert:</strong> If you can see colors and styling, Tailwind is working!
            </div>
            
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
              <strong>Green Success:</strong> All Tailwind classes are being applied correctly.
            </div>
            
            <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded">
              <strong>Blue Info:</strong> Your PostCSS and Tailwind configuration is working.
            </div>
            
            <div className="flex space-x-4 mt-6">
              <button className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-2 px-4 rounded transition-colors">
                Hover Me
              </button>
              <button className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded transition-colors">
                Test Button
              </button>
            </div>
            
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="h-16 bg-red-300 rounded"></div>
              <div className="h-16 bg-yellow-300 rounded"></div>
              <div className="h-16 bg-blue-300 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }
