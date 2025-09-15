'use client'

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getQueues, removeFromQueue, verifyTa } from '../actions';
import TAControls from '../../components/TAControls';
import Queue from '../../components/Queue';
import StationMap from '../../components/StationMap';
import { database } from '../../lib/firebase';
import { ref, onValue } from 'firebase/database';

export default function TAPage() {
  const [queues, setQueues] = useState<{ [key: string]: { [key: string]: any } }>({});
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const storedPassword = localStorage.getItem('ta-password');
    if (storedPassword) {
      const checkAuth = async () => {
        const result = await verifyTa(storedPassword);
        if (result.success) {
          setIsAuthenticated(true);
        }
      };
      checkAuth();
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      const queuesRef = ref(database, 'queues');
      const unsubscribe = onValue(queuesRef, (snapshot) => {
        const data = snapshot.val();
        setQueues(data || {});
      });

      return () => unsubscribe();
    }
  }, [isAuthenticated]);

  const handleLoginSuccess = (password: string) => {
    localStorage.setItem('ta-password', password);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('ta-password');
    setIsAuthenticated(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">TA Dashboard</h1>
          <Link href="/" className="text-sm text-blue-400 hover:underline">← Back to Student View</Link>
        </div>
        <TAControls isAuthenticated={isAuthenticated} onLoginSuccess={handleLoginSuccess} onLogout={handleLogout} />
        {isAuthenticated ? (
          <>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <Queue title="Questions Queue" queue={queues.question || {}} queueType="question" isAuthenticated={isAuthenticated} onRemove={removeFromQueue} />
              <Queue title="Pass-offs Queue" queue={queues['pass-off'] || {}} queueType="pass-off" isAuthenticated={isAuthenticated} onRemove={removeFromQueue} />
            </div>
            <div className="mt-8">
              <StationMap queues={queues} />
            </div>
          </>
        ) : (
          <div className="text-center bg-gray-800 p-8 rounded-lg">
            <p className="text-xl">Please log in to view the queues.</p>
          </div>
        )}
      </div>
    </div>
  );
}
