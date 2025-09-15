import Link from 'next/link';
import { getQueues } from '../actions';
import TAControls from '../../components/TAControls';
import Queue from '../../components/Queue';
import StationMap from '../../components/StationMap';

export default async function TAPage() {
  const queues = await getQueues();

  // A simple check for authentication state, in a real app this would be more robust
  // For now, we assume if you're on this page, you might be a TA, but controls are locked.
  const isAuthenticated = false; 

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold">TA Dashboard</h1>
            <Link href="/" className="text-sm text-blue-400 hover:underline">← Back to Student View</Link>
        </div>
        <TAControls />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Queue title="Questions Queue" queue={queues.question || {}} queueType="question" isAuthenticated={isAuthenticated} />
          <Queue title="Pass-offs Queue" queue={queues['pass-off'] || {}} queueType="pass-off" isAuthenticated={isAuthenticated} />
        </div>
        <div className="mt-8">
          <StationMap queues={queues} />
        </div>
      </div>
    </div>
  );
}
