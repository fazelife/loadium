import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge, type LoadStatus } from "./StatusBadge";
import { MapPin, Package, Weight, DollarSign, Clock, ArrowRight } from "lucide-react";

export interface Load {
  id: string;
  loadBoard: string;
  broker: string;
  origin: string;
  destination: string;
  equipmentType: string;
  weight: number;
  rate: number;
  distance: number;
  status: LoadStatus;
  postedTime: string;
}

interface LoadCardProps {
  load: Load;
  onViewDetails?: (load: Load) => void;
}

export function LoadCard({ load, onViewDetails }: LoadCardProps) {
  const ratePerMile = load.distance > 0 ? (load.rate / load.distance).toFixed(2) : "0.00";
  
  return (
    <Card 
      className="hover-elevate transition-all duration-150 border-l-4"
      style={{ borderLeftColor: load.status === 'available' ? 'hsl(var(--chart-2))' : 'hsl(var(--border))' }}
      data-testid={`card-load-${load.id}`}
    >
      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-sm font-semibold" data-testid={`text-load-id-${load.id}`}>
                #{load.id}
              </span>
              <span className="text-xs text-muted-foreground">•</span>
              <span className="text-sm text-muted-foreground truncate">{load.broker}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
              <Clock className="h-3 w-3" />
              <span>{load.postedTime}</span>
            </div>
          </div>
          <StatusBadge status={load.status} />
        </div>

        {/* Route */}
        <div className="flex items-center gap-2 py-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-0.5">
              <MapPin className="h-3 w-3" />
              <span>Origin</span>
            </div>
            <div className="font-medium text-sm truncate" data-testid={`text-origin-${load.id}`}>
              {load.origin}
            </div>
          </div>
          <ArrowRight className="h-5 w-5 text-muted-foreground flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-0.5">
              <MapPin className="h-3 w-3" />
              <span>Destination</span>
            </div>
            <div className="font-medium text-sm truncate" data-testid={`text-destination-${load.id}`}>
              {load.destination}
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-3 pt-2 border-t">
          <div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
              <Package className="h-3 w-3" />
              <span>Equipment</span>
            </div>
            <div className="font-medium text-sm" data-testid={`text-equipment-${load.id}`}>
              {load.equipmentType}
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
              <Weight className="h-3 w-3" />
              <span>Weight</span>
            </div>
            <div className="font-mono text-sm font-medium" data-testid={`text-weight-${load.id}`}>
              {load.weight.toLocaleString()} lbs
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
              <DollarSign className="h-3 w-3" />
              <span>Total Rate</span>
            </div>
            <div className="font-mono text-sm font-semibold text-chart-2" data-testid={`text-rate-${load.id}`}>
              ${load.rate.toLocaleString()}
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
              <DollarSign className="h-3 w-3" />
              <span>Per Mile</span>
            </div>
            <div className="font-mono text-sm font-semibold" data-testid={`text-rate-per-mile-${load.id}`}>
              ${ratePerMile}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-2 pt-2">
          <span className="text-xs text-muted-foreground">{load.loadBoard}</span>
          <Button 
            size="sm" 
            onClick={() => onViewDetails?.(load)}
            data-testid={`button-view-details-${load.id}`}
          >
            View Details
          </Button>
        </div>
      </div>
    </Card>
  );
}
