import schedule from "node-schedule";
import { storage } from "../storage";
import { aggregateLoads } from "./loadAggregator";

let isRefreshing = false;

// Refresh loads from all load boards
export async function refreshLoads() {
  if (isRefreshing) {
    console.log("Refresh already in progress, skipping...");
    return;
  }

  try {
    isRefreshing = true;
    console.log("Starting scheduled load refresh...");

    // Aggregate loads from all boards
    const newLoads = await aggregateLoads();

    // Clear old loads and store new ones
    await storage.clearLoads();
    await storage.createLoads(newLoads);

    console.log(`Refresh complete: ${newLoads.length} loads stored`);
  } catch (error) {
    console.error("Error during scheduled refresh:", error);
  } finally {
    isRefreshing = false;
  }
}

// Initialize scheduler for hourly refresh
export function initializeScheduler() {
  console.log("Initializing load refresh scheduler...");

  // Trigger initial refresh on startup
  refreshLoads().then(() => {
    console.log("Initial load refresh completed");
  });

  // Schedule refresh every hour at minute 0
  schedule.scheduleJob("0 * * * *", async () => {
    console.log("Hourly refresh triggered");
    await refreshLoads();
  });

  console.log("Scheduler initialized: Loads will refresh every hour");
}

// For manual refresh (called from API endpoint)
export { refreshLoads as manualRefresh };
