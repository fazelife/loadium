import { LoadMetrics } from '../LoadMetrics';

export default function LoadMetricsExample() {
  return (
    <LoadMetrics 
      totalLoads={1247} 
      avgRate={2.35} 
      lastUpdated="2 min ago" 
    />
  );
}
