'use client'

import { useState, useEffect } from 'react';
import Link from 'next/link';

import { removeFromQueue, verifyTa } from '../actions';
import TAControls from '../../components/TAControls';
import Queue from '../../components/Queue';
import { database } from '../../lib/firebase';
import { ref, onValue } from 'firebase/database';
import { FaChalkboardTeacher, FaArrowRight, FaArrowLeft } from 'react-icons/fa';

interface QueueItem {
  timestamp: number;
}

interface Queues {
  [key: string]: { 
    [key: string]: QueueItem 
  };
}

export default function TAPage() {
  const [queues, setQueues] = useState<Queues>({});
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
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto card">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-extrabold">TA Dashboard</h1>
          <div className="flex gap-4">
            <Link href="/presenter" className="button button-secondary text-sm flex items-center gap-2">
              <FaChalkboardTeacher /> Presenter View <FaArrowRight />
            </Link>
            <Link href="/" className="button button-secondary text-sm flex items-center gap-2">
              <FaArrowLeft /> Back to Student View
            </Link>
          </div>
        </div>
        {isAuthenticated ? (
          <>
            <div className="mt-8 grid grid-cols-2 gap-8">
              <Queue title="Questions Queue" queue={queues.question || {}} queueType="question" isAuthenticated={isAuthenticated} onRemove={removeFromQueue} />
              <Queue title="Pass-offs Queue" queue={queues['pass-off'] || {}} queueType="pass-off" isAuthenticated={isAuthenticated} onRemove={removeFromQueue} />
            </div>
          </>
        ) : (
          <div className="text-center card p-8">
            <p className="text-xl">Please log in to view the queues.</p>
          </div>
        )}
        <TAControls isAuthenticated={isAuthenticated} onLoginSuccess={handleLoginSuccess} onLogout={handleLogout} />
      </div>
    </div>
  );

}
