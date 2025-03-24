import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { fullAssessmentSchema, aiInsights } from "@shared/schema";
import { getAiInsights } from "./perplexity";
import { ZodError } from "zod";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);

  // prefix all routes with /api
  
  // Submit full assessment
  app.post("/api/assessments", async (req: Request, res: Response) => {
    try {
      // Validate the request body
      const validatedData = fullAssessmentSchema.parse(req.body);
      
      // Submit the assessment
      const { assessment, company } = await storage.submitFullAssessment(validatedData);
      
      // Get AI insights asynchronously
      try {
        const insights = await getAiInsights(validatedData);
        
        // Store the AI insights
        const aiInsight = await storage.createAiInsight({
          companyId: company.id,
          query: JSON.stringify(validatedData),
          response: insights.response,
          maturityScore: insights.maturityScore,
          recommendations: insights.recommendations,
        });
        
        // Update assessment score and status
        await storage.updateAssessmentStatus(assessment.id, "completed");
        
        // Return the assessment with AI insights
        return res.status(201).json({
          assessmentId: assessment.id,
          companyId: company.id,
          aiInsight
        });
      } catch (error) {
        // If AI insights fail, still return the assessment
        console.error("Error getting AI insights:", error);
        
        return res.status(201).json({
          assessmentId: assessment.id,
          companyId: company.id,
          error: "Failed to generate AI insights. Please try again later."
        });
      }
    } catch (error) {
      if (error instanceof ZodError) {
        // Convert Zod validation error to a more readable format
        const validationError = fromZodError(error);
        return res.status(400).json({ error: validationError.message });
      }
      
      console.error("Error submitting assessment:", error);
      return res.status(500).json({ error: "Failed to submit assessment" });
    }
  });

  // Get assessment by ID
  app.get("/api/assessments/:id", async (req: Request, res: Response) => {
    try {
      const assessmentId = parseInt(req.params.id);
      
      if (isNaN(assessmentId)) {
        return res.status(400).json({ error: "Invalid assessment ID" });
      }
      
      const fullAssessment = await storage.getFullAssessment(assessmentId);
      
      if (!fullAssessment) {
        return res.status(404).json({ error: "Assessment not found" });
      }
      
      return res.status(200).json(fullAssessment);
    } catch (error) {
      console.error("Error getting assessment:", error);
      return res.status(500).json({ error: "Failed to get assessment" });
    }
  });

  // Get industry benchmark data
  app.get("/api/benchmarks/:industry", async (req: Request, res: Response) => {
    try {
      const industry = req.params.industry;
      
      // Industry benchmark data
      // This would typically come from a database or external API
      // For now, we'll use mock data based on the industry
      const benchmarkData = getBenchmarkData(industry);
      
      return res.status(200).json(benchmarkData);
    } catch (error) {
      console.error("Error getting benchmark data:", error);
      return res.status(500).json({ error: "Failed to get benchmark data" });
    }
  });

  return httpServer;
}

// Helper function to get benchmark data based on industry
function getBenchmarkData(industry: string) {
  const industries = [
    "manufacturing", "retail", "financial", "healthcare", 
    "transportation", "energy", "agriculture", "construction", 
    "education", "government", "other"
  ];
  
  // Default benchmark categories
  const categories = [
    "Data Readiness", 
    "Technical Infrastructure", 
    "AI Capabilities", 
    "Staff Skills", 
    "Leadership Support"
  ];
  
  // Generate data based on industry
  // In a real application, this would come from a database of actual benchmarks
  const industryIndex = industries.indexOf(industry);
  const baseValue = (industryIndex !== -1) ? 50 + industryIndex * 3 : 50;
  
  return {
    industry,
    categories,
    values: {
      industry: categories.map((_, i) => Math.min(85, baseValue + i * 4)),
      average: categories.map(() => 60),
      user: categories.map(() => 0), // This will be filled in on the client side
    }
  };
}
