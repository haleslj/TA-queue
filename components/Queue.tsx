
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
        <div className="card p-6">
            <h2 className="text-2xl font-semibold mb-4">{title}</h2>
            <ul className="space-y-2">
                {sortedQueue.map(([stationNumber]) => (
                    <li key={stationNumber} className="list-item">
                        <span>Station {stationNumber}</span>
                        {isAuthenticated && (
                            <button onClick={() => onRemove(parseInt(stationNumber), queueType)} className="button button-secondary text-sm">Remove</button>
                        )}
                    </li>
                ))}
            </ul>
            {sortedQueue.length === 0 && <p className="text-gray-400">The queue is empty.</p>}

        </div>
    );
}
