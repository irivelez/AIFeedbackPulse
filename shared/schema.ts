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

// Tech stack table
export const techStacks = pgTable("tech_stacks", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull().references(() => companies.id),
  deploymentType: text("deployment_type").notNull(), // on-premises, cloud, hybrid
  mainSystems: jsonb("main_systems").notNull(), // list of systems they use
  customSystems: boolean("custom_systems").default(false).notNull(),
  dataManagement: text("data_management").notNull(), // how they manage data
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Pain points table
export const painPoints = pgTable("pain_points", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull().references(() => companies.id),
  technicalChallenges: jsonb("technical_challenges").notNull(), // list of challenges
  priority: text("priority").notNull(), // what they want to fix first
  businessImpact: text("business_impact").notNull(), // how it affects their business
  previousAttempts: text("previous_attempts").notNull(), // what they've tried before
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// AI Familiarity table
export const aiFamiliarity = pgTable("ai_familiarity", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull().references(() => companies.id),
  familiarity: integer("familiarity").notNull(), // 1-5 scale
  currentUses: jsonb("current_uses").notNull(), // how they currently use AI if at all
  interests: jsonb("interests").notNull(), // what AI capabilities interest them
  concerns: jsonb("concerns").notNull(), // what concerns they have about AI
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Contact Information table
export const contactInfo = pgTable("contact_info", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull().references(() => companies.id),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  preferredContact: text("preferred_contact").notNull(),
  feedbackPermission: boolean("feedback_permission").default(false).notNull(),
  insightPermission: boolean("insight_permission").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// AI Insights table
export const aiInsights = pgTable("ai_insights", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull().references(() => companies.id),
  query: text("query").notNull(),
  response: text("response").notNull(),
  readinessScore: integer("readiness_score").notNull(),
  keyObservations: jsonb("key_observations").notNull(),
  citations: jsonb("citations").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Assessments table (to track the full assessment)
export const assessments = pgTable("assessments", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull().references(() => companies.id),
  status: text("status").notNull().default("in_progress"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  completedAt: timestamp("completed_at"),
});

// Insert schemas for validation
export const insertCompanySchema = createInsertSchema(companies).omit({ id: true, createdAt: true });
export const insertTechStackSchema = createInsertSchema(techStacks).omit({ id: true, createdAt: true });
export const insertPainPointsSchema = createInsertSchema(painPoints).omit({ id: true, createdAt: true });
export const insertAiFamiliaritySchema = createInsertSchema(aiFamiliarity).omit({ id: true, createdAt: true });
export const insertContactInfoSchema = createInsertSchema(contactInfo).omit({ id: true, createdAt: true });
export const insertAiInsightsSchema = createInsertSchema(aiInsights).omit({ id: true, createdAt: true });
export const insertAssessmentSchema = createInsertSchema(assessments).omit({ id: true, createdAt: true, completedAt: true });

// Types for the database models
export type Company = typeof companies.$inferSelect;
export type InsertCompany = z.infer<typeof insertCompanySchema>;

export type TechStack = typeof techStacks.$inferSelect;
export type InsertTechStack = z.infer<typeof insertTechStackSchema>;

export type PainPoint = typeof painPoints.$inferSelect;
export type InsertPainPoint = z.infer<typeof insertPainPointsSchema>;

export type AiFamiliarityData = typeof aiFamiliarity.$inferSelect;
export type InsertAiFamiliarityData = z.infer<typeof insertAiFamiliaritySchema>;

export type ContactInfo = typeof contactInfo.$inferSelect;
export type InsertContactInfo = z.infer<typeof insertContactInfoSchema>;

export type AiInsight = typeof aiInsights.$inferSelect;
export type InsertAiInsight = z.infer<typeof insertAiInsightsSchema>;

export type Assessment = typeof assessments.$inferSelect;
export type InsertAssessment = z.infer<typeof insertAssessmentSchema>;

// Chat conversation (used for the chat-like interface)
export const conversationSchema = z.object({
  id: z.string().optional(),
  messages: z.array(
    z.object({
      id: z.string(),
      role: z.enum(['system', 'user', 'assistant']),
      content: z.string(),
      timestamp: z.date().optional(),
    })
  ),
  currentQuestion: z.string().optional(),
  progress: z.number(),
  complete: z.boolean().default(false),
});
export type Conversation = z.infer<typeof conversationSchema>;

// Full Assessment Type (combines all steps)
export const fullAssessmentSchema = z.object({
  company: insertCompanySchema,
  techStack: insertTechStackSchema.omit({ companyId: true }),
  painPoints: insertPainPointsSchema.omit({ companyId: true }),
  aiFamiliarity: insertAiFamiliaritySchema.omit({ companyId: true }),
  contactInfo: insertContactInfoSchema.omit({ companyId: true }),
});

export type FullAssessment = z.infer<typeof fullAssessmentSchema>;
