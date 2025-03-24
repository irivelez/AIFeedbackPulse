import { 
  Company, InsertCompany, 
  TechStack, InsertTechStack,
  PainPoint, InsertPainPoint,
  AiFamiliarityData, InsertAiFamiliarityData,
  ContactInfo, InsertContactInfo,
  AiInsight, InsertAiInsight,
  Assessment, InsertAssessment,
  FullAssessment
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";
import { 
  companies, techStacks, painPoints, 
  aiFamiliarity, contactInfo, aiInsights, assessments 
} from "@shared/schema";

export interface IStorage {
  // Company methods
  createCompany(data: InsertCompany): Promise<Company>;
  getCompany(id: number): Promise<Company | undefined>;
  
  // Tech Stack methods
  createTechStack(data: InsertTechStack): Promise<TechStack>;
  getTechStack(companyId: number): Promise<TechStack | undefined>;
  
  // Pain Points methods
  createPainPoints(data: InsertPainPoint): Promise<PainPoint>;
  getPainPoints(companyId: number): Promise<PainPoint | undefined>;
  
  // AI Familiarity methods
  createAiFamiliarity(data: InsertAiFamiliarityData): Promise<AiFamiliarityData>;
  getAiFamiliarity(companyId: number): Promise<AiFamiliarityData | undefined>;
  
  // Contact Info methods
  createContactInfo(data: InsertContactInfo): Promise<ContactInfo>;
  getContactInfo(companyId: number): Promise<ContactInfo | undefined>;
  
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
    techStack?: TechStack;
    painPoints?: PainPoint;
    aiFamiliarityData?: AiFamiliarityData;
    contactInfo?: ContactInfo;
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
  
  // Tech Stack methods
  async createTechStack(data: InsertTechStack): Promise<TechStack> {
    const [techStack] = await db
      .insert(techStacks)
      .values(data)
      .returning();
    return techStack;
  }

  async getTechStack(companyId: number): Promise<TechStack | undefined> {
    const [techStack] = await db
      .select()
      .from(techStacks)
      .where(eq(techStacks.companyId, companyId));
    return techStack;
  }
  
  // Pain Points methods
  async createPainPoints(data: InsertPainPoint): Promise<PainPoint> {
    const [painPoint] = await db
      .insert(painPoints)
      .values(data)
      .returning();
    return painPoint;
  }

  async getPainPoints(companyId: number): Promise<PainPoint | undefined> {
    const [painPoint] = await db
      .select()
      .from(painPoints)
      .where(eq(painPoints.companyId, companyId));
    return painPoint;
  }
  
  // AI Familiarity methods
  async createAiFamiliarity(data: InsertAiFamiliarityData): Promise<AiFamiliarityData> {
    const [familiarityData] = await db
      .insert(aiFamiliarity)
      .values(data)
      .returning();
    return familiarityData;
  }

  async getAiFamiliarity(companyId: number): Promise<AiFamiliarityData | undefined> {
    const [familiarityData] = await db
      .select()
      .from(aiFamiliarity)
      .where(eq(aiFamiliarity.companyId, companyId));
    return familiarityData;
  }
  
  // Contact Info methods
  async createContactInfo(data: InsertContactInfo): Promise<ContactInfo> {
    const [contactInfoData] = await db
      .insert(contactInfo)
      .values(data)
      .returning();
    return contactInfoData;
  }

  async getContactInfo(companyId: number): Promise<ContactInfo | undefined> {
    const [contactInfoData] = await db
      .select()
      .from(contactInfo)
      .where(eq(contactInfo.companyId, companyId));
    return contactInfoData;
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
    
    // Create tech stack with company id
    await this.createTechStack({
      ...data.techStack,
      companyId: company.id
    });
    
    // Create pain points with company id
    await this.createPainPoints({
      ...data.painPoints,
      companyId: company.id
    });
    
    // Create AI familiarity with company id
    await this.createAiFamiliarity({
      ...data.aiFamiliarity,
      companyId: company.id
    });
    
    // Create contact info with company id
    await this.createContactInfo({
      ...data.contactInfo,
      companyId: company.id
    });
    
    // Return the assessment and company
    return { assessment, company };
  }
  
  // Get full assessment data
  async getFullAssessment(assessmentId: number): Promise<{
    assessment: Assessment;
    company: Company;
    techStack?: TechStack;
    painPoints?: PainPoint;
    aiFamiliarityData?: AiFamiliarityData;
    contactInfo?: ContactInfo;
    aiInsight?: AiInsight;
  } | undefined> {
    const assessment = await this.getAssessment(assessmentId);
    if (!assessment) return undefined;
    
    const company = await this.getCompany(assessment.companyId);
    if (!company) return undefined;
    
    const techStack = await this.getTechStack(company.id);
    const painPoints = await this.getPainPoints(company.id);
    const aiFamiliarityData = await this.getAiFamiliarity(company.id);
    const contactInfo = await this.getContactInfo(company.id);
    const aiInsight = await this.getAiInsight(company.id);
    
    return {
      assessment,
      company,
      techStack,
      painPoints,
      aiFamiliarityData,
      contactInfo,
      aiInsight
    };
  }
}

export const storage = new DatabaseStorage();
