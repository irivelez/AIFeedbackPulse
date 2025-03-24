import { useParams } from "wouter";
import { AppHeader } from "@/components/AppHeader";
import { AppFooter } from "@/components/AppFooter";
import { AssessmentForm } from "@/components/assessment/AssessmentForm";
import { useQuery } from "@tanstack/react-query";

export default function Assessment() {
  const params = useParams();
  const assessmentId = params.id ? parseInt(params.id) : undefined;
  
  // If we have an assessment ID, fetch the assessment data
  const { data: assessment, isLoading } = useQuery({
    queryKey: assessmentId ? [`/api/assessments/${assessmentId}`] : null,
    enabled: !!assessmentId,
  });

  return (
    <div className="bg-gray-50 text-gray-800 font-sans min-h-screen flex flex-col">
      <AppHeader />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow">
        {assessmentId && isLoading ? (
          <div className="py-12 text-center">
            <p className="text-lg text-gray-600">Loading assessment data...</p>
          </div>
        ) : (
          <AssessmentForm />
        )}
      </main>
      
      <AppFooter />
    </div>
  );
}
