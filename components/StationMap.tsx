interface StationMapProps {
    queues: {
        question: { [key: string]: { } };
        'pass-off': { [key: string]: { } };
    };
}

export default function StationMap({ queues }: StationMapProps) {
    const stations = Array.from({ length: 12 }, (_, i) => i + 1);

    const getStationStatus = (stationNumber: number) => {
        if (queues.question[stationNumber]) {
            return `bg-blue-600`; // In question queue
        }
        if (queues['pass-off'][stationNumber]) {
            return `bg-green-600`; // In pass-off queue
        }
        return 'bg-gray-700'; // Empty
    };

    return (
        <div className="bg-gray-800 p-4 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">Lab Stations</h2>
            <div className="grid grid-cols-6 gap-4">
                {stations.map(stationNumber => (
                    <div key={stationNumber} className={`p-4 rounded-lg flex flex-col items-center justify-center ${getStationStatus(stationNumber)}`}>
                        <span className="text-lg font-bold">{stationNumber}</span>
                        <span className="text-sm">
                            {queues.question[stationNumber] ? 'Question' : queues['pass-off'][stationNumber] ? 'Pass-off' : 'Empty'}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
