"use client";

import { useState } from 'react';
import { authAPI } from '@/lib/api';

export default function DebugLoginPage() {
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const testLogin = async (email: string, password: string) => {
    try {
      const response = await authAPI.signin({ email, password });
      setResults(prev => [...prev, {
        email,
        success: true,
        data: response.data,
        timestamp: new Date().toISOString()
      }]);
    } catch (error: any) {
      setResults(prev => [...prev, {
        email,
        success: false,
        error: error.response?.data || error.message,
        timestamp: new Date().toISOString()
      }]);
    }
  };

  const testAllLogins = async () => {
    setLoading(true);
    setResults([]);
    
    const credentials = [
      { email: 'hr@company.com', password: '12345678' },
      { email: 'manager@company.com', password: '12345678' },
      { email: 'employee@company.com', password: '12345678' },
      { email: 'alice@company.com', password: '12345678' }
    ];

    for (const cred of credentials) {
      await testLogin(cred.email, cred.password);
      await new Promise(resolve => setTimeout(resolve, 500)); // Small delay
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Login Debug Tool</h1>
        
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <h2 className="text-xl font-semibold mb-4">Test All Login Credentials</h2>
          <button
            onClick={testAllLogins}
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Testing...' : 'Test All Logins'}
          </button>
        </div>

        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <h2 className="text-xl font-semibold mb-4">Test Individual Login</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email:</label>
              <input
                type="email"
                className="w-full p-2 border rounded"
                defaultValue="manager@company.com"
                id="test-email"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Password:</label>
              <input
                type="password"
                className="w-full p-2 border rounded"
                defaultValue="12345678"
                id="test-password"
              />
            </div>
          </div>
          <button
            onClick={() => {
              const email = (document.getElementById('test-email') as HTMLInputElement).value;
              const password = (document.getElementById('test-password') as HTMLInputElement).value;
              testLogin(email, password);
            }}
            className="mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Test Login
          </button>
        </div>

        {results.length > 0 && (
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Test Results</h2>
            <div className="space-y-4">
              {results.map((result, index) => (
                <div key={index} className={`p-4 rounded border-l-4 ${
                  result.success ? 'bg-green-50 border-green-500' : 'bg-red-50 border-red-500'
                }`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium">{result.email}</h3>
                      <p className="text-sm text-gray-600">
                        {new Date(result.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs ${
                      result.success ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'
                    }`}>
                      {result.success ? 'SUCCESS' : 'FAILED'}
                    </span>
                  </div>
                  
                  {result.success ? (
                    <div className="mt-2 text-sm">
                      <p><strong>User:</strong> {result.data.user.firstName} {result.data.user.lastName}</p>
                      <p><strong>Role:</strong> {result.data.user.role}</p>
                      <p><strong>Department:</strong> {result.data.user.department}</p>
                      <p><strong>Token:</strong> {result.data.accessToken.substring(0, 30)}...</p>
                    </div>
                  ) : (
                    <div className="mt-2 text-sm text-red-600">
                      <p><strong>Error:</strong> {JSON.stringify(result.error)}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-6">
          <h3 className="font-medium text-yellow-800">Instructions:</h3>
          <ul className="text-sm text-yellow-700 mt-2 space-y-1">
            <li>1. Click "Test All Logins" to test all credentials</li>
            <li>2. Check the results to see which logins work</li>
            <li>3. If all logins fail, there's a backend connectivity issue</li>
            <li>4. If specific logins fail, check the database</li>
            <li>5. Go back to <a href="/auth/signin" className="underline">Login Page</a> to test manually</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
