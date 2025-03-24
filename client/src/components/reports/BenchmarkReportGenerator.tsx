import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BenchmarkChart } from "@/components/charts/BenchmarkChart";
import { getMaturityLabel } from "@/lib/utils";
import { Download, FileText, CheckCircle, Share2 } from "lucide-react";
import { usePDF } from "react-to-pdf";
import { toast } from "@/hooks/use-toast";

interface BenchmarkReportGeneratorProps {
  assessmentData: {
    company: {
      name: string;
      industry: string;
      companySize: string;
      role: string;
      country: string;
    };
    aiInsight?: {
      response: string;
      readinessScore: number;
      keyObservations: string[];
      citations: string[];
    };
  };
  benchmarkData: {
    industry: string;
    categories: string[];
    values: {
      industry: number[];
      average: number[];
    };
  };
}

export function BenchmarkReportGenerator({ 
  assessmentData, 
  benchmarkData 
}: BenchmarkReportGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);
  
  // Get maturity score and label
  const maturityScore = assessmentData?.aiInsight?.readinessScore || 50;
  const maturityLabel = getMaturityLabel(maturityScore);
  
  // Get key observations
  const keyObservations = assessmentData?.aiInsight?.keyObservations || [
    "Organizations in your industry are increasingly adopting AI technologies",
    "Data integration remains a key challenge for digital transformation",
    "Technical expertise and leadership support are crucial success factors"
  ];
  
  // Get industry benchmark scores
  const userScores = [
    maturityScore,
    Math.max(maturityScore - 10, 30),
    Math.min(maturityScore + 5, 90),
    Math.max(maturityScore - 5, 35),
    Math.min(maturityScore + 10, 95),
  ];
  
  // Use the PDF generation hook
  const { toPDF, targetRef } = usePDF({
    filename: `${assessmentData.company.name.replace(/\s+/g, "-")}-benchmark-report.pdf`,
    page: {
      margin: 20,
      format: [850, 1100],
      orientation: "portrait"
    },
  });
  
  // Generate PDF report
  const handleGenerateReport = async () => {
    if (!targetRef.current) return;
    
    setIsGenerating(true);
    
    try {
      await toPDF();
      
      toast({
        title: "Report Generated Successfully",
        description: "Your benchmark report has been downloaded.",
      });
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast({
        title: "Failed to Generate Report",
        description: "Please try again later or contact support.",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-semibold text-gray-900">Industry Benchmark Report</h3>
          <div className="flex space-x-2">
            <Button 
              onClick={handleGenerateReport}
              disabled={isGenerating}
              size="sm"
            >
              {isGenerating ? "Generating..." : "Generate Report"}
              <Download className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
        <p className="text-sm text-gray-500 mt-1">
          Compare your organization's digital maturity with industry benchmarks
        </p>
      </div>
      
      {/* Preview of the report */}
      <Card className="p-4 mb-8 border-dashed">
        <div className="text-center text-sm text-gray-500 mb-2">
          <FileText className="inline-block h-4 w-4 mr-1" />
          Report Preview
        </div>
        
        <div className="bg-white rounded border p-4 max-h-96 overflow-auto">
          <div className="scale-90 origin-top">
            {/* This div contains the actual report content */}
            <div ref={reportRef} className="p-8 bg-white text-black">
              {/* Report Header */}
              <div className="border-b pb-4 mb-6">
                <h1 className="text-2xl font-bold text-center">
                  Digital Transformation Benchmark Report
                </h1>
                <div className="flex justify-between text-sm text-gray-600 mt-4">
                  <div>
                    <p><strong>Company:</strong> {assessmentData.company.name}</p>
                    <p><strong>Industry:</strong> {assessmentData.company.industry}</p>
                    <p><strong>Size:</strong> {assessmentData.company.companySize}</p>
                  </div>
                  <div>
                    <p><strong>Generated:</strong> {new Date().toLocaleDateString()}</p>
                    <p><strong>Country:</strong> {assessmentData.company.country}</p>
                  </div>
                </div>
              </div>
              
              {/* Maturity Score Section */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold mb-4">Digital Maturity Score</h2>
                <div className="flex items-center mb-2">
                  <div className="w-1/3">
                    <div className="text-5xl font-bold text-primary-600">
                      {maturityScore}<span className="text-base font-normal">/100</span>
                    </div>
                    <div className="text-lg font-medium text-primary-600 mt-1">
                      {maturityLabel}
                    </div>
                  </div>
                  <div className="w-2/3 pl-6">
                    <div className="relative pt-1">
                      <div className="overflow-hidden h-4 mb-4 text-xs flex rounded bg-gray-200">
                        <div 
                          style={{ width: `${maturityScore}%` }} 
                          className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-primary-600"
                        ></div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">
                      Your organization's digital maturity score is {maturityScore}/100, 
                      which places you in the <strong>{maturityLabel}</strong> category 
                      compared to similar organizations in your industry.
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Industry Benchmark Chart */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold mb-4">Industry Comparison</h2>
                <div className="h-64 bg-white rounded-lg border border-gray-200 p-2">
                  <BenchmarkChart 
                    data={benchmarkData} 
                    userScores={userScores}
                  />
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  This chart compares your organization's performance against industry
                  benchmarks across key digital transformation dimensions.
                </p>
              </div>
              
              {/* Key Observations */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold mb-4">Key Observations</h2>
                <ul className="space-y-2">
                  {keyObservations.map((observation, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-800">{observation}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Recommendations */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold mb-4">Recommended Next Steps</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border rounded-lg p-4 bg-gray-50">
                    <h3 className="font-medium mb-2">Short-term Actions</h3>
                    <ul className="text-sm space-y-2">
                      <li className="flex items-start">
                        <span className="text-primary-600 mr-2">•</span>
                        <span>Conduct a comprehensive data readiness assessment</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-primary-600 mr-2">•</span>
                        <span>Identify immediate automation opportunities</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-primary-600 mr-2">•</span>
                        <span>Establish digital transformation governance</span>
                      </li>
                    </ul>
                  </div>
                  <div className="border rounded-lg p-4 bg-gray-50">
                    <h3 className="font-medium mb-2">Long-term Strategy</h3>
                    <ul className="text-sm space-y-2">
                      <li className="flex items-start">
                        <span className="text-primary-600 mr-2">•</span>
                        <span>Develop a roadmap for AI implementation</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-primary-600 mr-2">•</span>
                        <span>Invest in tech stack modernization</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-primary-600 mr-2">•</span>
                        <span>Build capabilities through training and hiring</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              
              {/* Citations and Footer */}
              <div>
                <h2 className="text-xl font-semibold mb-4">Industry Research Sources</h2>
                <div className="text-xs text-gray-600 space-y-1">
                  {assessmentData?.aiInsight?.citations?.map((citation, index) => (
                    <p key={index}>{index + 1}. {citation}</p>
                  )) || (
                    <>
                      <p>1. Industry Digital Transformation Report 2024, IDC</p>
                      <p>2. AI Adoption Trends in {assessmentData.company.industry}, Gartner</p>
                      <p>3. Digital Maturity Index, McKinsey & Company</p>
                    </>
                  )}
                </div>
                
                <div className="mt-8 pt-4 border-t text-center text-xs text-gray-500">
                  <p>This report was generated based on your assessment responses and industry benchmarks.</p>
                  <p>© {new Date().getFullYear()} AI Transformation Assessment Platform</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
      
      <div className="mt-4 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0 sm:space-x-4">
        <div className="text-sm text-gray-600">
          <p>This report provides a snapshot of your organization's digital transformation readiness compared to industry benchmarks.</p>
          <p>You can download it as a PDF to share with your team or stakeholders.</p>
        </div>
        
        <div className="flex space-x-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => {
              // Copy a shareable link to clipboard (placeholder for actual functionality)
              navigator.clipboard.writeText(window.location.href)
                .then(() => {
                  toast({
                    title: "Link Copied",
                    description: "A shareable link has been copied to your clipboard.",
                  });
                })
                .catch(() => {
                  toast({
                    title: "Failed to Copy Link",
                    description: "Please try again or copy the URL manually.",
                    variant: "destructive"
                  });
                });
            }}
          >
            <Share2 className="mr-2 h-4 w-4" />
            Share Report
          </Button>
          <Button 
            onClick={handleGenerateReport}
            disabled={isGenerating}
            size="sm"
          >
            {isGenerating ? "Generating..." : "Generate PDF"}
            <Download className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}