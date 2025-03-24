import { FullAssessment } from '@shared/schema';

const PERPLEXITY_API_KEY = process.env.PERPLEXITY_API_KEY || '';

interface PerplexityResponse {
  id: string;
  model: string;
  object: string;
  created: number;
  citations: string[];
  choices: {
    index: number;
    finish_reason: string;
    message: {
      role: string;
      content: string;
    };
  }[];
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export async function getAiInsights(assessment: FullAssessment): Promise<{
  response: string;
  maturityScore: number;
  recommendations: string[];
}> {
  try {
    // Create a prompt based on the assessment data
    const prompt = createPrompt(assessment);
    
    const response = await fetch('https://api.perplexity.ai/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${PERPLEXITY_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.1-sonar-small-128k-online',
        messages: [
          {
            role: 'system',
            content: 'You are an AI digital transformation consultant specializing in helping businesses adopt AI technologies. Provide concise, actionable insights based on the assessment data provided. Include a digital maturity score (0-100) and 3-4 specific recommendations.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.2,
        max_tokens: 800,
        top_p: 0.9,
        stream: false
      })
    });

    if (!response.ok) {
      throw new Error(`Perplexity API error: ${response.status} ${response.statusText}`);
    }

    const data: PerplexityResponse = await response.json();
    
    // Extract the insights, maturity score, and recommendations
    return parseAiResponse(data.choices[0].message.content);
  } catch (error) {
    console.error('Error getting AI insights:', error);
    return {
      response: 'We encountered an issue generating AI insights. Please try again later.',
      maturityScore: 50,
      recommendations: [
        'Consider reviewing your current technology stack',
        'Assess your organization\'s data management practices',
        'Evaluate staff training needs for digital skills',
        'Explore industry-specific AI use cases'
      ]
    };
  }
}

function createPrompt(assessment: FullAssessment): string {
  return `
I need a digital transformation assessment for a ${assessment.company.companySize} company in the ${assessment.company.industry} industry in ${assessment.company.country}.

COMPANY PROFILE:
- Industry: ${assessment.company.industry}
- Size: ${assessment.company.companySize}
- Role of respondent: ${assessment.company.role}
- Country: ${assessment.company.country}

INFRASTRUCTURE:
- On-premises: ${assessment.infrastructure.onPremises ? 'Yes' : 'No'}
- Private cloud: ${assessment.infrastructure.privateCloud ? 'Yes' : 'No'}
- Public cloud: ${assessment.infrastructure.publicCloud ? 'Yes' : 'No'}
- Hybrid cloud: ${assessment.infrastructure.hybridCloud ? 'Yes' : 'No'}
- Critical systems: ${buildSystemsList(assessment.infrastructure)}
- Data storage: ${assessment.infrastructure.dataStorage}

CHALLENGES:
- Main challenges: ${buildChallengesList(assessment.challenges)}
- Top priority: ${assessment.challenges.priority}
- Specific process to improve: ${assessment.challenges.specificChallenges}

AI READINESS:
- Data quality (1-5): ${assessment.aiReadiness.dataQuality}
- AI skills (1-5): ${assessment.aiReadiness.aiSkills}
- Leadership support (1-5): ${assessment.aiReadiness.leadership}
- AI interests: ${buildAiInterestsList(assessment.aiReadiness)}

IMPLEMENTATION:
- Success criteria: ${assessment.successCriteria.criteria}
- Timeline: ${assessment.successCriteria.timeline}
- Budget: ${assessment.successCriteria.budget}

Please provide:
1. A digital maturity score (0-100)
2. A brief assessment of their readiness for AI adoption
3. 3-4 concrete recommendations for next steps
4. Industry-specific insights for their digital transformation journey

Format the response as:
DIGITAL MATURITY SCORE: [Score/100]

ASSESSMENT:
[Brief assessment text]

RECOMMENDATIONS:
- [Recommendation 1]
- [Recommendation 2]
- [Recommendation 3]
- [Recommendation 4 if applicable]
`;
}

function buildSystemsList(infrastructure: FullAssessment['infrastructure']): string {
  const systems = [];
  if (infrastructure.erp) systems.push('ERP');
  if (infrastructure.crm) systems.push('CRM');
  if (infrastructure.hrManagement) systems.push('HR Management');
  if (infrastructure.ecommerce) systems.push('E-commerce');
  if (infrastructure.supplyChain) systems.push('Supply Chain');
  if (infrastructure.customBuilt) systems.push('Custom-built applications');
  
  return systems.length > 0 ? systems.join(', ') : 'None specified';
}

function buildChallengesList(challenges: FullAssessment['challenges']): string {
  const challengesList = [];
  if (challenges.legacySystems) challengesList.push('Legacy systems');
  if (challenges.integrationIssues) challengesList.push('Integration issues');
  if (challenges.dataManagement) challengesList.push('Data management');
  if (challenges.securityConcerns) challengesList.push('Security concerns');
  if (challenges.lackOfSkills) challengesList.push('Lack of skills');
  if (challenges.highItCosts) challengesList.push('High IT costs');
  if (challenges.scalingInfrastructure) challengesList.push('Scaling infrastructure');
  
  return challengesList.length > 0 ? challengesList.join(', ') : 'None specified';
}

function buildAiInterestsList(aiReadiness: FullAssessment['aiReadiness']): string {
  const interests = [];
  if (aiReadiness.nlp) interests.push('Natural Language Processing');
  if (aiReadiness.ml) interests.push('Machine Learning/Predictive Analytics');
  if (aiReadiness.computerVision) interests.push('Computer Vision');
  if (aiReadiness.rpa) interests.push('Robotic Process Automation');
  if (aiReadiness.recommendationSystems) interests.push('Recommendation Systems');
  
  return interests.length > 0 ? interests.join(', ') : 'None specified';
}

function parseAiResponse(content: string): {
  response: string;
  maturityScore: number;
  recommendations: string[];
} {
  // Default values
  let maturityScore = 50;
  let recommendations: string[] = [];
  
  // Extract maturity score
  const scoreMatch = content.match(/DIGITAL MATURITY SCORE:\s*(\d+)/i);
  if (scoreMatch && scoreMatch[1]) {
    maturityScore = parseInt(scoreMatch[1], 10);
  }
  
  // Extract recommendations
  const recommendationsSection = content.match(/RECOMMENDATIONS:([\s\S]*?)(?:\n\n|$)/i);
  if (recommendationsSection && recommendationsSection[1]) {
    recommendations = recommendationsSection[1]
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.startsWith('-') || line.startsWith('*'))
      .map(line => line.replace(/^[-*]\s+/, ''))
      .filter(line => line.length > 0);
  }
  
  // If no recommendations were extracted, provide default ones
  if (recommendations.length === 0) {
    recommendations = [
      'Consider conducting a comprehensive data audit',
      'Develop a clear AI adoption roadmap',
      'Invest in staff training and skill development',
      'Start with a small, focused AI proof-of-concept'
    ];
  }
  
  return {
    response: content,
    maturityScore,
    recommendations
  };
}
