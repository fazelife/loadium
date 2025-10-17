import { LoadCard } from '../LoadCard';

export default function LoadCardExample() {
  const mockLoad = {
    id: "LD-2847",
    loadBoard: "DAT",
    broker: "Prime Freight Solutions",
    origin: "Chicago, IL",
    destination: "Dallas, TX",
    equipmentType: "Dry Van",
    weight: 42000,
    rate: 2850,
    distance: 925,
    status: "available" as const,
    postedTime: "15 min ago"
  };

  return (
    <div className="max-w-md">
      <LoadCard load={mockLoad} onViewDetails={(load) => console.log('View details:', load)} />
    </div>
  );
}
