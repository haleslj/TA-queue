'use client'

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { removeFromQueue, verifyTa } from '../actions';
import Queue from '../../components/Queue';
import { database } from '../../lib/firebase';
import { ref, onValue } from 'firebase/database';
import { FaArrowLeft } from 'react-icons/fa';

interface QueueItem {
  timestamp: number;
}

interface Queues {
  [key: string]: { 
    [key: string]: QueueItem 
  };
}

export default function PresenterPage() {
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

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto card">
        {isAuthenticated ? (
          <>
            <div className="grid grid-cols-2 gap-8">
              <Queue title="Questions Queue" queue={queues.question || {}} queueType="question" isAuthenticated={isAuthenticated} onRemove={removeFromQueue} />
              <Queue title="Pass-offs Queue" queue={queues['pass-off'] || {}} queueType="pass-off" isAuthenticated={isAuthenticated} onRemove={removeFromQueue} />
            </div>
          </>
        ) : (
          <div className="text-center card p-8">
            <p className="text-xl">Please log in to view the queues.</p>
          </div>
        )}
        <div className="flex justify-center mt-8">
          <Link href="/ta" className="button button-secondary text-sm flex items-center gap-2">
            <FaArrowLeft /> Back to TA Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
