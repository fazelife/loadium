import { type InsertLoad } from "@shared/schema";

// Simulated load board scraper
// In production, this would use actual web scraping or API calls to load boards
// Note: Most load boards require authentication and subscriptions

const LOAD_BOARDS = [
  "DAT",
  "Truckstop.com",
  "123Loadboard",
  "Trucker Path",
  "Amazon Relay",
  "Direct Freight",
  "C.H. Robinson",
  "Uber Freight",
];

const EQUIPMENT_TYPES = [
  "Dry Van",
  "Flatbed",
  "Reefer",
  "Step Deck",
  "Power Only",
  "Hot Shot",
  "Lowboy",
];

const STATUSES = ["available", "pending", "booked", "expired"];

const CITIES = [
  { city: "Chicago", state: "IL" },
  { city: "Los Angeles", state: "CA" },
  { city: "Atlanta", state: "GA" },
  { city: "Dallas", state: "TX" },
  { city: "Phoenix", state: "AZ" },
  { city: "Miami", state: "FL" },
  { city: "Seattle", state: "WA" },
  { city: "Denver", state: "CO" },
  { city: "Houston", state: "TX" },
  { city: "Boston", state: "MA" },
  { city: "Portland", state: "OR" },
  { city: "Kansas City", state: "MO" },
  { city: "New Orleans", state: "LA" },
  { city: "Memphis", state: "TN" },
  { city: "Indianapolis", state: "IN" },
];

const BROKERS = [
  "Prime Freight Solutions",
  "National Transport Co",
  "Swift Logistics",
  "Amazon Freight",
  "Midwest Carriers",
  "Uber Freight",
  "TQL Freight",
  "C.H. Robinson",
  "XPO Logistics",
  "J.B. Hunt",
  "Schneider National",
  "Werner Enterprises",
];

const POSTED_TIMES = [
  "5 min ago",
  "15 min ago",
  "23 min ago",
  "45 min ago",
  "1 hour ago",
  "2 hours ago",
  "3 hours ago",
  "4 hours ago",
];

function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateLoadId(): string {
  return `LD-${getRandomInt(1000, 9999)}`;
}

function calculateDistance(origin: string, destination: string): number {
  // Simplified distance calculation (random for simulation)
  // In production, you'd use a real distance calculation API
  return getRandomInt(100, 2000);
}

// Simulated scraper for a single load board
async function scrapeLoadBoard(boardName: string): Promise<InsertLoad[]> {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, getRandomInt(100, 500)));

  const numLoads = getRandomInt(5, 15);
  const loads: InsertLoad[] = [];

  for (let i = 0; i < numLoads; i++) {
    const origin = getRandomElement(CITIES);
    const destination = getRandomElement(CITIES.filter((c) => c !== origin));
    const distance = calculateDistance(
      `${origin.city}, ${origin.state}`,
      `${destination.city}, ${destination.state}`
    );
    const ratePerMile = Math.random() * 2 + 1.5; // $1.50 - $3.50 per mile
    const rate = Math.round(distance * ratePerMile);

    loads.push({
      id: generateLoadId(),
      loadBoard: boardName,
      broker: getRandomElement(BROKERS),
      origin: `${origin.city}, ${origin.state}`,
      destination: `${destination.city}, ${destination.state}`,
      equipmentType: getRandomElement(EQUIPMENT_TYPES),
      weight: getRandomInt(15000, 45000),
      rate,
      distance,
      status: getRandomElement(STATUSES),
      postedTime: getRandomElement(POSTED_TIMES),
    });
  }

  return loads;
}

// Main aggregator function that scrapes all load boards
export async function aggregateLoads(): Promise<InsertLoad[]> {
  console.log("Starting load aggregation from all load boards...");

  // Scrape all load boards in parallel
  const scrapePromises = LOAD_BOARDS.map((board) => scrapeLoadBoard(board));
  const boardResults = await Promise.all(scrapePromises);

  // Flatten results
  const allLoads = boardResults.flat();

  console.log(`Successfully aggregated ${allLoads.length} loads from ${LOAD_BOARDS.length} load boards`);

  return allLoads;
}

// Get info about which boards are being scraped
export function getLoadBoardInfo() {
  return {
    boards: LOAD_BOARDS,
    count: LOAD_BOARDS.length,
  };
}
