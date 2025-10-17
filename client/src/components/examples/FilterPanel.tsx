import { FilterPanel } from '../FilterPanel';
import { useState } from 'react';

export default function FilterPanelExample() {
  const [selectedBoards, setSelectedBoards] = useState(['DAT', 'Truckstop.com']);
  const [rateRange, setRateRange] = useState<[number, number]>([0, 10000]);
  const [weightRange, setWeightRange] = useState<[number, number]>([0, 80000]);
  const [selectedEquipment, setSelectedEquipment] = useState(['Dry Van']);

  const handleClearFilters = () => {
    setSelectedBoards([]);
    setRateRange([0, 10000]);
    setWeightRange([0, 80000]);
    setSelectedEquipment([]);
  };

  return (
    <div className="h-[600px] w-[280px] border rounded-lg">
      <FilterPanel
        selectedBoards={selectedBoards}
        onBoardsChange={setSelectedBoards}
        rateRange={rateRange}
        onRateRangeChange={setRateRange}
        weightRange={weightRange}
        onWeightRangeChange={setWeightRange}
        selectedEquipment={selectedEquipment}
        onEquipmentChange={setSelectedEquipment}
        onClearFilters={handleClearFilters}
      />
    </div>
  );
}
