"use client";

import { useState } from 'react';
import { authAPI } from '@/lib/api';

export default function DebugAPIPage() {
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const testLogin = async () => {
    setLoading(true);
    setResult('Testing...');
    
    try {
      console.log('Making API call to:', process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001');
      console.log('Full API URL:', `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'}/api/auth/signin`);
      
      const response = await authAPI.signin({ 
        email: 'e@company.com', 
        password: '12345678' 
      });
      setResult(`✅ Success: ${response.data.message}`);
      console.log('✅ Response:', response.data);
    } catch (error: any) {
      const errorMsg = `❌ Error: ${error.message} - Status: ${error.response?.status} - Data: ${JSON.stringify(error.response?.data || {})}`;
      setResult(errorMsg);
      console.error('❌ Full Error:', error);
      console.error('❌ Error Response:', error.response);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">API Debug Page</h1>
      <p className="mb-4">API URL: {process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'}</p>
      <button 
        onClick={testLogin}
        disabled={loading}
        className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {loading ? 'Testing...' : 'Test Login API'}
      </button>
      <div className="mt-4 p-4 bg-gray-100 rounded">
        <pre>{result}</pre>
      </div>
    </div>
  );
}
