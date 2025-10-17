import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { aggregateLoads } from "./services/loadAggregator";
import { insertLoadSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // GET /api/loads - Fetch loads with optional filtering
  app.get("/api/loads", async (req, res) => {
    try {
      const {
        search,
        boards,
        equipment,
        minRate,
        maxRate,
        minWeight,
        maxWeight,
      } = req.query;

      const filters: any = {};

      if (search && typeof search === "string") {
        filters.searchQuery = search;
      }

      if (boards && typeof boards === "string") {
        filters.loadBoards = boards.split(",");
      }

      if (equipment && typeof equipment === "string") {
        filters.equipmentTypes = equipment.split(",");
      }

      if (minRate) filters.minRate = parseInt(minRate as string);
      if (maxRate) filters.maxRate = parseInt(maxRate as string);
      if (minWeight) filters.minWeight = parseInt(minWeight as string);
      if (maxWeight) filters.maxWeight = parseInt(maxWeight as string);

      const loads = await storage.filterLoads(filters);
      res.json(loads);
    } catch (error) {
      console.error("Error fetching loads:", error);
      res.status(500).json({ error: "Failed to fetch loads" });
    }
  });

  // POST /api/loads/refresh - Manually refresh loads
  app.post("/api/loads/refresh", async (req, res) => {
    try {
      console.log("Manual refresh triggered");

      // Aggregate loads from all boards
      const newLoads = await aggregateLoads();

      // Clear old loads and store new ones
      await storage.clearLoads();
      const storedLoads = await storage.createLoads(newLoads);

      res.json({
        success: true,
        count: storedLoads.length,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      console.error("Error refreshing loads:", error);
      res.status(500).json({ error: "Failed to refresh loads" });
    }
  });

  // GET /api/loads/stats - Get load statistics
  app.get("/api/loads/stats", async (req, res) => {
    try {
      const loads = await storage.getAllLoads();
      
      const totalLoads = loads.length;
      const avgRate = totalLoads > 0
        ? loads.reduce((sum, load) => sum + (load.rate / load.distance), 0) / totalLoads
        : 0;

      // Get last updated time from most recent load
      const lastUpdated = loads.length > 0
        ? loads.reduce((latest, load) => {
            return load.scrapedAt > latest ? load.scrapedAt : latest;
          }, loads[0].scrapedAt)
        : new Date();

      res.json({
        totalLoads,
        avgRate: parseFloat(avgRate.toFixed(2)),
        lastUpdated: lastUpdated.toISOString(),
      });
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
