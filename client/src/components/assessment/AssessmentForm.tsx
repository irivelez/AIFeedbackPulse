import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { AssessmentFormData } from "@/types/assessment";
import { fullAssessmentSchema } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { CompanyProfileStep } from "./CompanyProfileStep";
import { InfrastructureStep } from "./InfrastructureStep";
import { ChallengesStep } from "./ChallengesStep";
import { ReadinessStep } from "./ReadinessStep";
import { SuccessCriteriaStep } from "./SuccessCriteriaStep";
import { ResultsPreview } from "./ResultsPreview";

interface AssessmentFormProps {
  onComplete?: (assessmentId: number) => void;
}

export function AssessmentForm({ onComplete }: AssessmentFormProps) {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [showResults, setShowResults] = useState(false);
  const [assessmentResult, setAssessmentResult] = useState<any>(null);
  
  const steps = [
    { title: "Company Profile" },
    { title: "Current Infrastructure" },
    { title: "Challenges & Needs" },
    { title: "AI Readiness" },
    { title: "Success Criteria & Contact Information" }
  ];
  
  const totalSteps = steps.length;
  
  // Initialize form with default values
  const methods = useForm<AssessmentFormData>({
    resolver: zodResolver(fullAssessmentSchema),
    defaultValues: {
      company: {
        name: "",
        industry: "",
        companySize: "",
        role: "",
        country: ""
      },
      infrastructure: {
        onPremises: false,
        privateCloud: false,
        publicCloud: false,
        hybridCloud: false,
        erp: false,
        crm: false,
        hrManagement: false,
        ecommerce: false,
        supplyChain: false,
        customBuilt: false,
        dataStorage: ""
      },
      challenges: {
        legacySystems: false,
        integrationIssues: false,
        dataManagement: false,
        securityConcerns: false,
        lackOfSkills: false,
        highItCosts: false,
        scalingInfrastructure: false,
        priority: "",
        specificChallenges: ""
      },
      aiReadiness: {
        dataQuality: 0,
        aiSkills: 0,
        leadership: 0,
        nlp: false,
        ml: false,
        computerVision: false,
        rpa: false,
        recommendationSystems: false
      },
      successCriteria: {
        criteria: "",
        timeline: "",
        budget: "",
        name: "",
        email: "",
        phone: "",
        preferredContact: "email",
        consent: false
      }
    }
  });
  
  // Submit mutation
  const submitMutation = useMutation({
    mutationFn: async (data: AssessmentFormData) => {
      const response = await apiRequest("POST", "/api/assessments", data);
      return response.json();
    },
    onSuccess: (data) => {
      setAssessmentResult(data);
      setShowResults(true);
      
      if (onComplete && data.assessmentId) {
        onComplete(data.assessmentId);
      }
      
      toast({
        title: "Assessment submitted successfully!",
        description: "Your personalized AI insights are ready.",
        variant: "default",
      });
    },
    onError: (error) => {
      toast({
        title: "Error submitting assessment",
        description: error instanceof Error ? error.message : "Please try again",
        variant: "destructive",
      });
    }
  });

  const nextStep = async () => {
    const currentStepName = getStepName(currentStep);
    const result = await methods.trigger(currentStepName as any, { 
      shouldFocus: true 
    });
    
    if (result) {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const onSubmit = async (data: AssessmentFormData) => {
    submitMutation.mutate(data);
  };
  
  const getStepName = (step: number): string => {
    switch (step) {
      case 1: return "company";
      case 2: return "infrastructure";
      case 3: return "challenges";
      case 4: return "aiReadiness";
      case 5: return "successCriteria";
      default: return "company";
    }
  };

  return (
    <section className="mb-16">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Progress Bar */}
        <div className="p-6 bg-gray-50 border-b border-gray-200">
          <div className="max-w-3xl mx-auto">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-xl font-semibold text-gray-900">
                {showResults ? "Assessment Results" : steps[currentStep - 1].title}
              </h2>
              <span className="text-sm font-medium text-gray-500">
                {showResults ? "Complete" : `Step ${currentStep} of ${totalSteps}`}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className="bg-primary-600 h-2.5 rounded-full" 
                style={{ width: showResults ? "100%" : `${(currentStep / totalSteps) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Form Container */}
        <FormProvider {...methods}>
          <form onSubmit={methods.handleSubmit(onSubmit)} className="p-6">
            <div className="max-w-3xl mx-auto">
              
              {/* Form Steps */}
              {!showResults ? (
                <>
                  {currentStep === 1 && <CompanyProfileStep />}
                  {currentStep === 2 && <InfrastructureStep />}
                  {currentStep === 3 && <ChallengesStep />}
                  {currentStep === 4 && <ReadinessStep />}
                  {currentStep === 5 && <SuccessCriteriaStep />}
                  
                  {/* Navigation Buttons */}
                  <div className="mt-8 flex justify-between">
                    {currentStep > 1 ? (
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={prevStep}
                      >
                        Previous
                      </Button>
                    ) : (
                      <div></div>
                    )}
                    
                    {currentStep < totalSteps ? (
                      <Button 
                        type="button"
                        onClick={nextStep}
                      >
                        Next
                      </Button>
                    ) : (
                      <Button 
                        type="submit"
                        disabled={submitMutation.isPending}
                      >
                        {submitMutation.isPending ? "Submitting..." : "Submit Assessment"}
                      </Button>
                    )}
                  </div>
                </>
              ) : (
                <ResultsPreview assessmentResult={assessmentResult} />
              )}
            </div>
          </form>
        </FormProvider>
      </div>
    </section>
  );
}
