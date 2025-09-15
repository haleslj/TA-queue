import { getQueues } from './actions';
import TAControls from '../components/TAControls';
import JoinQueueForm from '../components/JoinQueueForm';
import Queue from '../components/Queue';
import StationMap from '../components/StationMap';

export default async function Home() {
  const queues = await getQueues();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4">
      <h1 className="text-4xl font-bold mb-8">TA Queue</h1>
      <div className="w-full max-w-4xl">
        <TAControls />
        <JoinQueueForm />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Queue title="Questions Queue" queue={queues.question || {}} queueType="question" isAuthenticated={false} />
          <Queue title="Pass-offs Queue" queue={queues['pass-off'] || {}} queueType="pass-off" isAuthenticated={false} />
        </div>
        <div className="mt-8">
          <StationMap queues={queues} />
        </div>
      </div>
    </div>
  );
}
