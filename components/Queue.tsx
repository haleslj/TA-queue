'use client'

interface QueueProps {
    title: string;
    queue: { [key: string]: { timestamp: number } };
    queueType: 'question' | 'pass-off';
    isAuthenticated: boolean;
    onRemove: (stationNumber: number, queueType: 'question' | 'pass-off') => void;
}

export default function Queue({ title, queue, queueType, isAuthenticated, onRemove }: QueueProps) {
    const sortedQueue = Object.entries(queue).sort(([, a], [, b]) => a.timestamp - b.timestamp);

    return (
        <div className="bg-gray-800 p-4 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">{title}</h2>
            <ul className="space-y-2">
                {sortedQueue.map(([stationNumber]) => (
                    <li key={stationNumber} className="flex justify-between items-center bg-gray-700 p-2 rounded-lg">
                        <span>Station {stationNumber}</span>
                        {isAuthenticated && (
                            <button onClick={() => onRemove(parseInt(stationNumber), queueType)} className="bg-yellow-600 hover:bg-yellow-700 text-white p-1 rounded-lg">Remove</button>
                        )}
                    </li>
                ))}
            </ul>
            {sortedQueue.length === 0 && <p className="text-gray-400">The queue is empty.</p>}
        </div>
    );
}
