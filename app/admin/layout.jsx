"use client";

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export default function AdminLayout({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  // Skip authentication check for login page
  const isLoginPage = pathname === '/admin/login';

  useEffect(() => {
    // Skip auth check for login page
    if (isLoginPage) {
      setIsLoading(false);
      return;
    }

    // Check if user is authenticated using API
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/admin/verify', {
          method: 'GET',
          credentials: 'include'
        });

        if (response.ok) {
          const data = await response.json();
          if (data.authenticated) {
            setIsAuthenticated(true);
          } else {
            router.push('/admin/login');
          }
        } else {
          router.push('/admin/login');
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        router.push('/admin/login');
      }
      setIsLoading(false);
    };

    checkAuth();
  }, [router, isLoginPage]);

  // For login page, render children directly without authentication
  if (isLoginPage) {
    return children;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] min-h-screen">
        {/* Sidebar */}
        <aside className="bg-white border-r border-gray-200 p-6">
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900">Kabini Admin</h2>
          </div>
          <nav className="space-y-2">
            <a href="/admin" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
              Dashboard
            </a>
            <a href="/admin/contacts" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
              Contacts
            </a>
            <a href="/admin/posts" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
              Posts
            </a>
          </nav>

          <div className="mt-8 pt-8 border-t border-gray-200">
            <button
              onClick={async () => {
                try {
                  await fetch('/api/admin/logout', {
                    method: 'POST',
                    credentials: 'include'
                  });
                  router.push('/admin/login');
                } catch (error) {
                  console.error('Logout failed:', error);
                  // Force logout anyway
                  router.push('/admin/login');
                }
              }}
              className="w-full px-3 py-2 text-left text-gray-700 hover:bg-red-50 hover:text-red-700 rounded-lg transition-colors"
            >
              Logout
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}


