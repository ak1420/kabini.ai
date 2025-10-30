"use client";

export default function TestLogin() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
        <h1 className="text-2xl font-bold mb-4">Test Login Page</h1>
        <p className="text-gray-600 mb-4">
          This is a test page to verify the admin routing works.
        </p>
        <div className="space-y-2">
          <p><strong>Expected URL:</strong> /admin/test-login</p>
          <p><strong>Status:</strong> ✅ Working</p>
        </div>
        <div className="mt-6">
          <a 
            href="/admin/login" 
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Go to Real Login
          </a>
        </div>
      </div>
    </div>
  );
}