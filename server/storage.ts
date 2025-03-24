import { 
  Company, InsertCompany, 
  Infrastructure, InsertInfrastructure,
  Challenge, InsertChallenge,
  AiReadiness, InsertAiReadiness,
  SuccessCriteria, InsertSuccessCriteria,
  AiInsight, InsertAiInsight,
  Assessment, InsertAssessment,
  FullAssessment
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";
import { 
  companies, infrastructures, challenges, 
  aiReadiness, successCriteria, aiInsights, assessments 
} from "@shared/schema";

export interface IStorage {
  // Company methods
  createCompany(data: InsertCompany): Promise<Company>;
  getCompany(id: number): Promise<Company | undefined>;
  
  // Infrastructure methods
  createInfrastructure(data: InsertInfrastructure): Promise<Infrastructure>;
  getInfrastructure(companyId: number): Promise<Infrastructure | undefined>;
  
  // Challenges methods
  createChallenges(data: InsertChallenge): Promise<Challenge>;
  getChallenges(companyId: number): Promise<Challenge | undefined>;
  
  // AI Readiness methods
  createAiReadiness(data: InsertAiReadiness): Promise<AiReadiness>;
  getAiReadiness(companyId: number): Promise<AiReadiness | undefined>;
  
  // Success Criteria methods
  createSuccessCriteria(data: InsertSuccessCriteria): Promise<SuccessCriteria>;
  getSuccessCriteria(companyId: number): Promise<SuccessCriteria | undefined>;
  
  // AI Insights methods
  createAiInsight(data: InsertAiInsight): Promise<AiInsight>;
  getAiInsight(companyId: number): Promise<AiInsight | undefined>;
  
  // Assessment methods
  createAssessment(data: InsertAssessment): Promise<Assessment>;
  getAssessment(id: number): Promise<Assessment | undefined>;
  updateAssessmentStatus(id: number, status: string): Promise<Assessment>;
  
  // Full assessment submission
  submitFullAssessment(data: FullAssessment): Promise<{
    assessment: Assessment;
    company: Company;
    aiInsight?: AiInsight;
  }>;
  
  // Get full assessment data
  getFullAssessment(assessmentId: number): Promise<{
    assessment: Assessment;
    company: Company;
    infrastructure?: Infrastructure;
    challenges?: Challenge;
    aiReadiness?: AiReadiness;
    successCriteria?: SuccessCriteria;
    aiInsight?: AiInsight;
  } | undefined>;
}

export class DatabaseStorage implements IStorage {
  // Company methods
  async createCompany(data: InsertCompany): Promise<Company> {
    const [company] = await db
      .insert(companies)
      .values(data)
      .returning();
    return company;
  }

  async getCompany(id: number): Promise<Company | undefined> {
    const [company] = await db
      .select()
      .from(companies)
      .where(eq(companies.id, id));
    return company;
  }
  
  // Infrastructure methods
  async createInfrastructure(data: InsertInfrastructure): Promise<Infrastructure> {
    const [infrastructure] = await db
      .insert(infrastructures)
      .values(data)
      .returning();
    return infrastructure;
  }

  async getInfrastructure(companyId: number): Promise<Infrastructure | undefined> {
    const [infrastructure] = await db
      .select()
      .from(infrastructures)
      .where(eq(infrastructures.companyId, companyId));
    return infrastructure;
  }
  
  // Challenges methods
  async createChallenges(data: InsertChallenge): Promise<Challenge> {
    const [challenge] = await db
      .insert(challenges)
      .values(data)
      .returning();
    return challenge;
  }

  async getChallenges(companyId: number): Promise<Challenge | undefined> {
    const [challenge] = await db
      .select()
      .from(challenges)
      .where(eq(challenges.companyId, companyId));
    return challenge;
  }
  
  // AI Readiness methods
  async createAiReadiness(data: InsertAiReadiness): Promise<AiReadiness> {
    const [readiness] = await db
      .insert(aiReadiness)
      .values(data)
      .returning();
    return readiness;
  }

  async getAiReadiness(companyId: number): Promise<AiReadiness | undefined> {
    const [readiness] = await db
      .select()
      .from(aiReadiness)
      .where(eq(aiReadiness.companyId, companyId));
    return readiness;
  }
  
  // Success Criteria methods
  async createSuccessCriteria(data: InsertSuccessCriteria): Promise<SuccessCriteria> {
    const [criteria] = await db
      .insert(successCriteria)
      .values(data)
      .returning();
    return criteria;
  }

  async getSuccessCriteria(companyId: number): Promise<SuccessCriteria | undefined> {
    const [criteria] = await db
      .select()
      .from(successCriteria)
      .where(eq(successCriteria.companyId, companyId));
    return criteria;
  }
  
  // AI Insights methods
  async createAiInsight(data: InsertAiInsight): Promise<AiInsight> {
    const [insight] = await db
      .insert(aiInsights)
      .values(data)
      .returning();
    return insight;
  }

  async getAiInsight(companyId: number): Promise<AiInsight | undefined> {
    const [insight] = await db
      .select()
      .from(aiInsights)
      .where(eq(aiInsights.companyId, companyId));
    return insight;
  }
  
  // Assessment methods
  async createAssessment(data: InsertAssessment): Promise<Assessment> {
    const [assessment] = await db
      .insert(assessments)
      .values(data)
      .returning();
    return assessment;
  }

  async getAssessment(id: number): Promise<Assessment | undefined> {
    const [assessment] = await db
      .select()
      .from(assessments)
      .where(eq(assessments.id, id));
    return assessment;
  }

  async updateAssessmentStatus(id: number, status: string): Promise<Assessment> {
    const now = new Date();
    const [assessment] = await db
      .update(assessments)
      .set({ 
        status, 
        ...(status === 'completed' ? { completedAt: now } : {})
      })
      .where(eq(assessments.id, id))
      .returning();
    return assessment;
  }
  
  // Full assessment submission
  async submitFullAssessment(data: FullAssessment): Promise<{
    assessment: Assessment;
    company: Company;
    aiInsight?: AiInsight;
  }> {
    // Create company first
    const company = await this.createCompany(data.company);
    
    // Create assessment record
    const assessment = await this.createAssessment({
      companyId: company.id,
      status: 'in_progress'
    });
    
    // Create infrastructure with company id
    await this.createInfrastructure({
      ...data.infrastructure,
      companyId: company.id
    });
    
    // Create challenges with company id
    await this.createChallenges({
      ...data.challenges,
      companyId: company.id
    });
    
    // Create AI readiness with company id
    await this.createAiReadiness({
      ...data.aiReadiness,
      companyId: company.id
    });
    
    // Create success criteria with company id
    await this.createSuccessCriteria({
      ...data.successCriteria,
      companyId: company.id
    });
    
    // Return the assessment and company
    return { assessment, company };
  }
  
  // Get full assessment data
  async getFullAssessment(assessmentId: number): Promise<{
    assessment: Assessment;
    company: Company;
    infrastructure?: Infrastructure;
    challenges?: Challenge;
    aiReadiness?: AiReadiness;
    successCriteria?: SuccessCriteria;
    aiInsight?: AiInsight;
  } | undefined> {
    const assessment = await this.getAssessment(assessmentId);
    if (!assessment) return undefined;
    
    const company = await this.getCompany(assessment.companyId);
    if (!company) return undefined;
    
    const infrastructure = await this.getInfrastructure(company.id);
    const challenges = await this.getChallenges(company.id);
    const aiReadiness = await this.getAiReadiness(company.id);
    const successCriteria = await this.getSuccessCriteria(company.id);
    const aiInsight = await this.getAiInsight(company.id);
    
    return {
      assessment,
      company,
      infrastructure,
      challenges,
      aiReadiness,
      successCriteria,
      aiInsight
    };
  }
}

export const storage = new DatabaseStorage();
