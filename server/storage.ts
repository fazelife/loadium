import { type User, type InsertUser, type Load, type InsertLoad } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Load operations
  getAllLoads(): Promise<Load[]>;
  getLoadById(id: string): Promise<Load | undefined>;
  createLoad(load: InsertLoad): Promise<Load>;
  createLoads(loads: InsertLoad[]): Promise<Load[]>;
  clearLoads(): Promise<void>;
  filterLoads(filters: {
    searchQuery?: string;
    loadBoards?: string[];
    equipmentTypes?: string[];
    minRate?: number;
    maxRate?: number;
    minWeight?: number;
    maxWeight?: number;
  }): Promise<Load[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private loads: Map<string, Load>;

  constructor() {
    this.users = new Map();
    this.loads = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllLoads(): Promise<Load[]> {
    return Array.from(this.loads.values());
  }

  async getLoadById(id: string): Promise<Load | undefined> {
    return this.loads.get(id);
  }

  async createLoad(insertLoad: InsertLoad): Promise<Load> {
    const load: Load = {
      ...insertLoad,
      scrapedAt: new Date(),
    };
    this.loads.set(load.id, load);
    return load;
  }

  async createLoads(insertLoads: InsertLoad[]): Promise<Load[]> {
    const createdLoads: Load[] = [];
    for (const insertLoad of insertLoads) {
      const load = await this.createLoad(insertLoad);
      createdLoads.push(load);
    }
    return createdLoads;
  }

  async clearLoads(): Promise<void> {
    this.loads.clear();
  }

  async filterLoads(filters: {
    searchQuery?: string;
    loadBoards?: string[];
    equipmentTypes?: string[];
    minRate?: number;
    maxRate?: number;
    minWeight?: number;
    maxWeight?: number;
  }): Promise<Load[]> {
    let loads = Array.from(this.loads.values());

    // Search filter
    if (filters.searchQuery) {
      const searchLower = filters.searchQuery.toLowerCase();
      loads = loads.filter((load) =>
        load.id.toLowerCase().includes(searchLower) ||
        load.broker.toLowerCase().includes(searchLower) ||
        load.origin.toLowerCase().includes(searchLower) ||
        load.destination.toLowerCase().includes(searchLower)
      );
    }

    // Load board filter
    if (filters.loadBoards && filters.loadBoards.length > 0) {
      loads = loads.filter((load) => filters.loadBoards!.includes(load.loadBoard));
    }

    // Equipment type filter
    if (filters.equipmentTypes && filters.equipmentTypes.length > 0) {
      loads = loads.filter((load) => filters.equipmentTypes!.includes(load.equipmentType));
    }

    // Rate range filter
    if (filters.minRate !== undefined) {
      loads = loads.filter((load) => load.rate >= filters.minRate!);
    }
    if (filters.maxRate !== undefined) {
      loads = loads.filter((load) => load.rate <= filters.maxRate!);
    }

    // Weight range filter
    if (filters.minWeight !== undefined) {
      loads = loads.filter((load) => load.weight >= filters.minWeight!);
    }
    if (filters.maxWeight !== undefined) {
      loads = loads.filter((load) => load.weight <= filters.maxWeight!);
    }

    return loads;
  }
}

export const storage = new MemStorage();
