import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertReportSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Neighborhoods routes
  app.get("/api/neighborhoods", async (req, res) => {
    try {
      const neighborhoods = await storage.getNeighborhoods();
      res.json(neighborhoods);
    } catch (error) {
      res.status(500).json({ message: "Failed to get neighborhoods" });
    }
  });

  app.patch("/api/neighborhoods/:name/risk", async (req, res) => {
    try {
      const { name } = req.params;
      const { riskLevel } = req.body;
      
      if (!["low", "medium", "high"].includes(riskLevel)) {
        return res.status(400).json({ message: "Invalid risk level" });
      }

      const neighborhood = await storage.updateNeighborhoodRisk(name, riskLevel);
      res.json(neighborhood);
    } catch (error) {
      res.status(500).json({ message: "Failed to update neighborhood risk" });
    }
  });

  // Reports routes
  app.get("/api/reports", async (req, res) => {
    try {
      const reports = await storage.getReports();
      res.json(reports);
    } catch (error) {
      res.status(500).json({ message: "Failed to get reports" });
    }
  });

  app.post("/api/reports", async (req, res) => {
    try {
      const reportData = insertReportSchema.parse(req.body);
      const report = await storage.createReport(reportData);
      res.status(201).json(report);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid report data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create report" });
    }
  });

  // Wanted persons routes
  app.get("/api/wanted", async (req, res) => {
    try {
      const wantedPersons = await storage.getWantedPersons();
      res.json(wantedPersons);
    } catch (error) {
      res.status(500).json({ message: "Failed to get wanted persons" });
    }
  });

  app.patch("/api/wanted/:id/captured", async (req, res) => {
    try {
      const { id } = req.params;
      const { captured } = req.body;
      
      if (typeof captured !== "boolean") {
        return res.status(400).json({ message: "Captured must be a boolean" });
      }

      const person = await storage.updateWantedPersonCaptured(id, captured);
      res.json(person);
    } catch (error) {
      res.status(500).json({ message: "Failed to update wanted person" });
    }
  });

  app.patch("/api/wanted/:id/last-seen", async (req, res) => {
    try {
      const { id } = req.params;
      const { lastSeen } = req.body;
      
      if (typeof lastSeen !== "string" || !lastSeen.trim()) {
        return res.status(400).json({ message: "Last seen location is required" });
      }

      const person = await storage.updateWantedPersonLastSeen(id, lastSeen.trim());
      res.json(person);
    } catch (error) {
      res.status(500).json({ message: "Failed to update last seen location" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
