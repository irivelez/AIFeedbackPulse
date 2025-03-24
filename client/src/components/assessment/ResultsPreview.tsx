import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { BenchmarkChart } from "@/components/charts/BenchmarkChart";
import { Skeleton } from "@/components/ui/skeleton";
import { CheckCircle, FileText, Download } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BenchmarkReportGenerator } from "@/components/reports/BenchmarkReportGenerator";
import { getMaturityLabel } from "@/lib/utils";

export function ResultsPreview({ assessmentResult }: { assessmentResult: any }) {
  const [maturityScore, setMaturityScore] = useState(58);
  const [maturityLabel, setMaturityLabel] = useState("Developing");
  
  // Get the AI insights if available
  const aiInsight = assessmentResult?.aiInsight;
  
  // Calculate maturity score from the AI insight
  useEffect(() => {
    if (aiInsight?.readinessScore) {
      setMaturityScore(aiInsight.readinessScore);
      setMaturityLabel(getMaturityLabel(aiInsight.readinessScore));
    }
  }, [aiInsight]);
  
  // Get industry benchmark data if available
  const industry = assessmentResult?.company?.industry || "other";
  
  const { data: benchmarkData, isLoading: benchmarkLoading } = useQuery({
    queryKey: [`/api/benchmarks/${industry}`],
    enabled: !!industry,
  });
  
  // Placeholder for recommendations if not available
  const recommendations = aiInsight?.recommendations || [
    "Schedule a data assessment workshop",
    "Pilot an RPA solution for customer support",
    "Develop a data governance framework",
    "Conduct AI readiness training for key staff"
  ];

  return (
    <div>
      <Tabs defaultValue="summary" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="summary">Assessment Summary</TabsTrigger>
          <TabsTrigger value="report">Benchmark Report</TabsTrigger>
        </TabsList>
        
        <TabsContent value="summary">
          <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Your Digital Transformation Assessment</h3>
            
            <div className="mb-6">
              <h4 className="text-lg font-medium text-gray-900 mb-2">Digital Maturity Score</h4>
              <div className="relative pt-1">
                <div className="flex mb-2 items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-primary-600 bg-primary-100">
                      {maturityLabel}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-semibold inline-block text-primary-600">
                      {maturityScore}/100
                    </span>
                  </div>
                </div>
                <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-gray-200">
                  <div 
                    style={{ width: `${maturityScore}%` }} 
                    className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-primary-600"
                  ></div>
                </div>
              </div>
            </div>
            
            <div className="mb-6">
              <h4 className="text-lg font-medium text-gray-900 mb-2">Industry Benchmark</h4>
              <div className="h-48 bg-white rounded-lg p-4 border border-gray-200">
                {benchmarkLoading ? (
                  <div className="h-full flex items-center justify-center">
                    <Skeleton className="h-full w-full" />
                  </div>
                ) : benchmarkData ? (
                  <BenchmarkChart 
                    data={benchmarkData} 
                    userScores={[
                      aiInsight?.readinessScore || 58,
                      aiInsight?.readinessScore ? Math.max(aiInsight.readinessScore - 10, 30) : 48,
                      aiInsight?.readinessScore ? Math.min(aiInsight.readinessScore + 5, 90) : 63,
                      aiInsight?.readinessScore ? Math.max(aiInsight.readinessScore - 5, 35) : 53,
                      aiInsight?.readinessScore ? Math.min(aiInsight.readinessScore + 10, 95) : 68,
                    ]}
                  />
                ) : (
                  <div className="h-full flex items-center justify-center bg-gray-100 rounded">
                    <span className="text-gray-500">Unable to load benchmark data</span>
                  </div>
                )}
              </div>
            </div>
            
            <div className="mb-6">
              <h4 className="text-lg font-medium text-gray-900 mb-2">AI-Powered Insights</h4>
              <div className="bg-accent-50 border border-accent-200 rounded-lg p-4">
                <div className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-accent-600 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  <div className="ml-3">
                    {aiInsight ? (
                      <div>
                        <p className="text-sm text-gray-700">
                          {aiInsight.response.split('\n\n')[1] || 
                          `Based on your assessment, we recommend focusing on data management improvements before full AI implementation. Your organization shows strong leadership support but would benefit from enhancing data quality and technical capabilities.`}
                        </p>
                        <p className="mt-2 text-sm text-gray-700">
                          {aiInsight.response.split('\n\n')[2] || 
                          `Consider starting with Robotic Process Automation (RPA) for your customer support process, which aligns with your goal of improving operational efficiency.`}
                        </p>
                      </div>
                    ) : (
                      <p className="text-sm text-gray-700">
                        Based on your assessment, we've analyzed your organization's digital readiness and identified key areas for improvement. Your organization shows potential for digital transformation with the right strategic approach.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-2">Recommended Next Steps</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                {recommendations.map((recommendation, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary-600 mr-2 mt-0.5" />
                    <span>{recommendation}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="mt-6">
            <p className="text-center text-gray-700 mb-4">
              Would you like our AI transformation team to contact you with a personalized adoption plan?
            </p>
            <div className="flex justify-center space-x-4">
              <Button>
                Request Consultation
              </Button>
              <Button 
                variant="outline" 
                onClick={() => {
                  const tabTrigger = document.querySelector('[data-value="report"]') as HTMLElement;
                  if (tabTrigger) tabTrigger.click();
                }}
              >
                <FileText className="mr-2 h-4 w-4" />
                Generate Report
              </Button>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="report">
          {benchmarkData && assessmentResult?.company ? (
            <BenchmarkReportGenerator 
              assessmentData={{
                company: assessmentResult.company,
                aiInsight: aiInsight,
              }}
              benchmarkData={benchmarkData}
            />
          ) : (
            <div className="flex flex-col items-center justify-center py-12 bg-gray-50 rounded-lg border border-gray-200">
              <FileText className="h-16 w-16 text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Report not available</h3>
              <p className="text-gray-600 text-center max-w-md mb-6">
                We couldn't generate your benchmark report because some required data is missing.
                Please make sure your assessment is complete.
              </p>
              <Button 
                variant="outline" 
                onClick={() => {
                  const tabTrigger = document.querySelector('[data-value="summary"]') as HTMLElement;
                  if (tabTrigger) tabTrigger.click();
                }}
              >
                Return to Summary
              </Button>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
