'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export default function PaymentSuccessPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simple timeout to simulate verification
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg">
        {loading ? (
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
            <h2 className="mt-6 text-xl font-bold text-gray-900">
              Verifying your payment...
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Please wait while we confirm your transaction.
            </p>
          </div>
        ) : (
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <h2 className="mt-6 text-xl font-bold text-gray-900">
              Payment successful!
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Thank you for upgrading to Premium. You now have access to all features.
            </p>
            <div className="mt-8">
              <Link href="/dashboard" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                Go to dashboard
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
} 