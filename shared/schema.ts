import { pgTable, text, serial, integer, boolean, timestamp, varchar, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Company info table
export const companies = pgTable("companies", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  industry: text("industry").notNull(),
  companySize: text("company_size").notNull(),
  role: text("role").notNull(),
  country: text("country").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Infrastructure table
export const infrastructures = pgTable("infrastructures", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull().references(() => companies.id),
  onPremises: boolean("on_premises").default(false).notNull(),
  privateCloud: boolean("private_cloud").default(false).notNull(),
  publicCloud: boolean("public_cloud").default(false).notNull(),
  hybridCloud: boolean("hybrid_cloud").default(false).notNull(),
  erp: boolean("erp").default(false).notNull(),
  crm: boolean("crm").default(false).notNull(),
  hrManagement: boolean("hr_management").default(false).notNull(),
  ecommerce: boolean("ecommerce").default(false).notNull(),
  supplyChain: boolean("supply_chain").default(false).notNull(),
  customBuilt: boolean("custom_built").default(false).notNull(),
  dataStorage: text("data_storage").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Challenges table
export const challenges = pgTable("challenges", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull().references(() => companies.id),
  legacySystems: boolean("legacy_systems").default(false).notNull(),
  integrationIssues: boolean("integration_issues").default(false).notNull(),
  dataManagement: boolean("data_management").default(false).notNull(),
  securityConcerns: boolean("security_concerns").default(false).notNull(),
  lackOfSkills: boolean("lack_of_skills").default(false).notNull(),
  highItCosts: boolean("high_it_costs").default(false).notNull(),
  scalingInfrastructure: boolean("scaling_infrastructure").default(false).notNull(),
  priority: text("priority").notNull(),
  specificChallenges: text("specific_challenges").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// AI Readiness table
export const aiReadiness = pgTable("ai_readiness", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull().references(() => companies.id),
  dataQuality: integer("data_quality").notNull(),
  aiSkills: integer("ai_skills").notNull(),
  leadership: integer("leadership").notNull(),
  nlp: boolean("nlp").default(false).notNull(),
  ml: boolean("ml").default(false).notNull(),
  computerVision: boolean("computer_vision").default(false).notNull(),
  rpa: boolean("rpa").default(false).notNull(),
  recommendationSystems: boolean("recommendation_systems").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Success Criteria table
export const successCriteria = pgTable("success_criteria", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull().references(() => companies.id),
  criteria: text("criteria").notNull(),
  timeline: text("timeline").notNull(),
  budget: text("budget").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  preferredContact: text("preferred_contact").notNull(),
  consent: boolean("consent").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// AI Insights table
export const aiInsights = pgTable("ai_insights", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull().references(() => companies.id),
  query: text("query").notNull(),
  response: text("response").notNull(),
  maturityScore: integer("maturity_score").notNull(),
  recommendations: jsonb("recommendations").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Assessments table (to track the full assessment)
export const assessments = pgTable("assessments", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull().references(() => companies.id),
  status: text("status").notNull().default("in_progress"),
  score: integer("score"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  completedAt: timestamp("completed_at"),
});

// Insert schemas for validation
export const insertCompanySchema = createInsertSchema(companies).omit({ id: true, createdAt: true });
export const insertInfrastructureSchema = createInsertSchema(infrastructures).omit({ id: true, createdAt: true });
export const insertChallengesSchema = createInsertSchema(challenges).omit({ id: true, createdAt: true });
export const insertAiReadinessSchema = createInsertSchema(aiReadiness).omit({ id: true, createdAt: true });
export const insertSuccessCriteriaSchema = createInsertSchema(successCriteria).omit({ id: true, createdAt: true });
export const insertAiInsightsSchema = createInsertSchema(aiInsights).omit({ id: true, createdAt: true });
export const insertAssessmentSchema = createInsertSchema(assessments).omit({ id: true, createdAt: true, completedAt: true });

// Types for the database models
export type Company = typeof companies.$inferSelect;
export type InsertCompany = z.infer<typeof insertCompanySchema>;

export type Infrastructure = typeof infrastructures.$inferSelect;
export type InsertInfrastructure = z.infer<typeof insertInfrastructureSchema>;

export type Challenge = typeof challenges.$inferSelect;
export type InsertChallenge = z.infer<typeof insertChallengesSchema>;

export type AiReadiness = typeof aiReadiness.$inferSelect;
export type InsertAiReadiness = z.infer<typeof insertAiReadinessSchema>;

export type SuccessCriteria = typeof successCriteria.$inferSelect;
export type InsertSuccessCriteria = z.infer<typeof insertSuccessCriteriaSchema>;

export type AiInsight = typeof aiInsights.$inferSelect;
export type InsertAiInsight = z.infer<typeof insertAiInsightsSchema>;

export type Assessment = typeof assessments.$inferSelect;
export type InsertAssessment = z.infer<typeof insertAssessmentSchema>;

// Full Assessment Type (combines all steps)
export const fullAssessmentSchema = z.object({
  company: insertCompanySchema,
  infrastructure: insertInfrastructureSchema.omit({ companyId: true }),
  challenges: insertChallengesSchema.omit({ companyId: true }),
  aiReadiness: insertAiReadinessSchema.omit({ companyId: true }),
  successCriteria: insertSuccessCriteriaSchema.omit({ companyId: true }),
});

export type FullAssessment = z.infer<typeof fullAssessmentSchema>;
