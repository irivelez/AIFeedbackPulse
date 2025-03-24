import { z } from "zod";
import { fullAssessmentSchema } from "@shared/schema";

export type AssessmentFormData = z.infer<typeof fullAssessmentSchema>;
