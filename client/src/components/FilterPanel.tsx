import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { X, Filter } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

interface FilterPanelProps {
  selectedBoards: string[];
  onBoardsChange: (boards: string[]) => void;
  rateRange: [number, number];
  onRateRangeChange: (range: [number, number]) => void;
  weightRange: [number, number];
  onWeightRangeChange: (range: [number, number]) => void;
  selectedEquipment: string[];
  onEquipmentChange: (equipment: string[]) => void;
  onClearFilters: () => void;
}

const loadBoards = [
  "DAT",
  "Truckstop.com",
  "123Loadboard",
  "Trucker Path",
  "Amazon Relay",
  "Direct Freight",
  "C.H. Robinson",
  "Uber Freight",
];

const equipmentTypes = [
  "Dry Van",
  "Flatbed",
  "Reefer",
  "Step Deck",
  "Power Only",
  "Hot Shot",
  "Lowboy",
];

export function FilterPanel({
  selectedBoards,
  onBoardsChange,
  rateRange,
  onRateRangeChange,
  weightRange,
  onWeightRangeChange,
  selectedEquipment,
  onEquipmentChange,
  onClearFilters,
}: FilterPanelProps) {
  const toggleBoard = (board: string) => {
    if (selectedBoards.includes(board)) {
      onBoardsChange(selectedBoards.filter((b) => b !== board));
    } else {
      onBoardsChange([...selectedBoards, board]);
    }
  };

  const toggleEquipment = (equipment: string) => {
    if (selectedEquipment.includes(equipment)) {
      onEquipmentChange(selectedEquipment.filter((e) => e !== equipment));
    } else {
      onEquipmentChange([...selectedEquipment, equipment]);
    }
  };

  const selectAllBoards = () => onBoardsChange(loadBoards);
  const deselectAllBoards = () => onBoardsChange([]);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4" />
          <h2 className="font-semibold">Filters</h2>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearFilters}
          data-testid="button-clear-filters"
        >
          <X className="h-4 w-4 mr-1" />
          Clear
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          {/* Load Boards */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="font-medium">Load Boards</Label>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 text-xs"
                  onClick={selectAllBoards}
                  data-testid="button-select-all-boards"
                >
                  All
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 text-xs"
                  onClick={deselectAllBoards}
                  data-testid="button-deselect-all-boards"
                >
                  None
                </Button>
              </div>
            </div>
            <div className="space-y-2">
              {loadBoards.map((board) => (
                <div key={board} className="flex items-center gap-2">
                  <Checkbox
                    id={`board-${board}`}
                    checked={selectedBoards.includes(board)}
                    onCheckedChange={() => toggleBoard(board)}
                    data-testid={`checkbox-board-${board.toLowerCase().replace(/\s+/g, '-')}`}
                  />
                  <Label
                    htmlFor={`board-${board}`}
                    className="text-sm font-normal cursor-pointer flex-1"
                  >
                    {board}
                  </Label>
                  {selectedBoards.includes(board) && (
                    <span className="text-xs font-mono text-muted-foreground">
                      {Math.floor(Math.random() * 200) + 50}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Equipment Type */}
          <div className="space-y-3">
            <Label className="font-medium">Equipment Type</Label>
            <div className="space-y-2">
              {equipmentTypes.map((equipment) => (
                <div key={equipment} className="flex items-center gap-2">
                  <Checkbox
                    id={`equipment-${equipment}`}
                    checked={selectedEquipment.includes(equipment)}
                    onCheckedChange={() => toggleEquipment(equipment)}
                    data-testid={`checkbox-equipment-${equipment.toLowerCase().replace(/\s+/g, '-')}`}
                  />
                  <Label
                    htmlFor={`equipment-${equipment}`}
                    className="text-sm font-normal cursor-pointer"
                  >
                    {equipment}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Rate Range */}
          <div className="space-y-3">
            <Label className="font-medium">Rate Range</Label>
            <div className="space-y-2">
              <Slider
                min={0}
                max={10000}
                step={100}
                value={rateRange}
                onValueChange={(value) => onRateRangeChange(value as [number, number])}
                data-testid="slider-rate-range"
              />
              <div className="flex items-center justify-between text-sm">
                <span className="font-mono text-muted-foreground">
                  ${rateRange[0].toLocaleString()}
                </span>
                <span className="font-mono text-muted-foreground">
                  ${rateRange[1].toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Weight Range */}
          <div className="space-y-3">
            <Label className="font-medium">Weight Range (lbs)</Label>
            <div className="space-y-2">
              <Slider
                min={0}
                max={80000}
                step={1000}
                value={weightRange}
                onValueChange={(value) => onWeightRangeChange(value as [number, number])}
                data-testid="slider-weight-range"
              />
              <div className="flex items-center justify-between text-sm">
                <span className="font-mono text-muted-foreground">
                  {weightRange[0].toLocaleString()}
                </span>
                <span className="font-mono text-muted-foreground">
                  {weightRange[1].toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
