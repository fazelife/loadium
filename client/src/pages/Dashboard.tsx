import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { LoadCard, type Load } from "@/components/LoadCard";
import { FilterPanel } from "@/components/FilterPanel";
import { SearchBar } from "@/components/SearchBar";
import { LoadMetrics } from "@/components/LoadMetrics";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { RefreshCw, SlidersHorizontal, TruckIcon } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBoards, setSelectedBoards] = useState(["DAT", "Truckstop.com", "123Loadboard", "Trucker Path", "Amazon Relay", "Direct Freight", "C.H. Robinson", "Uber Freight"]);
  const [rateRange, setRateRange] = useState<[number, number]>([0, 10000]);
  const [weightRange, setWeightRange] = useState<[number, number]>([0, 80000]);
  const [selectedEquipment, setSelectedEquipment] = useState<string[]>([]);
  const { toast } = useToast();

  // Build query params for load filtering
  const buildQueryParams = () => {
    const params = new URLSearchParams();
    
    if (searchQuery) params.append("search", searchQuery);
    if (selectedBoards.length > 0) params.append("boards", selectedBoards.join(","));
    if (selectedEquipment.length > 0) params.append("equipment", selectedEquipment.join(","));
    if (rateRange[0] > 0) params.append("minRate", rateRange[0].toString());
    if (rateRange[1] < 10000) params.append("maxRate", rateRange[1].toString());
    if (weightRange[0] > 0) params.append("minWeight", weightRange[0].toString());
    if (weightRange[1] < 80000) params.append("maxWeight", weightRange[1].toString());

    return params.toString();
  };

  // Fetch loads with filters
  const { data: loads = [], isLoading: loadsLoading } = useQuery<Load[]>({
    queryKey: ["/api/loads", searchQuery, selectedBoards, rateRange, weightRange, selectedEquipment],
    queryFn: async () => {
      const params = buildQueryParams();
      const response = await fetch(`/api/loads${params ? `?${params}` : ""}`);
      if (!response.ok) throw new Error("Failed to fetch loads");
      return response.json();
    },
  });

  // Fetch stats
  const { data: stats } = useQuery({
    queryKey: ["/api/loads/stats"],
    queryFn: async () => {
      const response = await fetch("/api/loads/stats");
      if (!response.ok) throw new Error("Failed to fetch stats");
      return response.json();
    },
    refetchInterval: 60000, // Refetch every minute
  });

  // Manual refresh mutation
  const refreshMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/loads/refresh");
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/loads"] });
      queryClient.invalidateQueries({ queryKey: ["/api/loads/stats"] });
      toast({
        title: "Loads refreshed",
        description: "Successfully updated loads from all load boards",
      });
    },
    onError: () => {
      toast({
        title: "Refresh failed",
        description: "Failed to refresh loads. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleClearFilters = () => {
    setSelectedBoards([]);
    setRateRange([0, 10000]);
    setWeightRange([0, 80000]);
    setSelectedEquipment([]);
    setSearchQuery("");
  };

  const handleRefresh = () => {
    refreshMutation.mutate();
  };

  // Calculate relative time
  const getRelativeTime = (timestamp: string) => {
    const now = new Date();
    const then = new Date(timestamp);
    const diffMs = now.getTime() - then.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} min ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  };

  const totalLoads = stats?.totalLoads || 0;
  const avgRate = stats?.avgRate || 0;
  const lastUpdated = stats?.lastUpdated ? getRelativeTime(stats.lastUpdated) : "Never";

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-80 border-r bg-card">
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
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="border-b bg-background">
          <div className="p-4 space-y-4">
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <TruckIcon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h1 className="text-xl font-semibold">Freight Co-Pilot</h1>
                  <p className="text-sm text-muted-foreground">All load boards, one dashboard</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleRefresh}
                  disabled={refreshMutation.isPending}
                  data-testid="button-refresh"
                >
                  <RefreshCw className={`h-4 w-4 ${refreshMutation.isPending ? 'animate-spin' : ''}`} />
                </Button>
                <ThemeToggle />
              </div>
            </div>

            {/* Search and Metrics */}
            <div className="flex items-center gap-4 flex-wrap">
              <Sheet>
                <SheetTrigger asChild className="lg:hidden">
                  <Button variant="outline" size="icon" data-testid="button-open-filters">
                    <SlidersHorizontal className="h-4 w-4" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 p-0">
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
                </SheetContent>
              </Sheet>

              <SearchBar value={searchQuery} onChange={setSearchQuery} />
            </div>

            {/* Metrics */}
            <LoadMetrics
              totalLoads={totalLoads}
              avgRate={avgRate}
              lastUpdated={lastUpdated}
            />
          </div>
        </header>

        {/* Load Cards Grid */}
        <main className="flex-1 overflow-auto p-4">
          {loadsLoading ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-2 text-muted-foreground" />
                <p className="text-muted-foreground">Loading loads...</p>
              </div>
            </div>
          ) : loads.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <TruckIcon className="h-16 w-16 text-muted-foreground/50 mb-4" />
              <h3 className="text-lg font-semibold mb-2">No loads match your filters</h3>
              <p className="text-muted-foreground mb-4">Try adjusting your search or filters</p>
              <Button onClick={handleClearFilters} data-testid="button-clear-filters-empty">
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
              {loads.map((load) => (
                <LoadCard
                  key={load.id}
                  load={load}
                  onViewDetails={(load) => console.log("View details for load:", load)}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
