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
  readinessScore: number;
  keyObservations: string[];
  citations: string[];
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
            content: `You are an AI assistant that helps IT professionals understand their technological landscape and readiness for digital transformation. 
            Your goal is to provide a thoughtful analysis of their current situation, WITHOUT suggesting solutions or implementations.
            Focus on understanding their pain points and challenges, not on selling or prescribing specific technologies.
            Include an AI readiness score (0-100) and 3-4 key observations about their situation.
            Base your insights on publicly available information from industry reports, case studies, and research papers.
            Always cite your sources.`
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.2,
        max_tokens: 800,
        top_p: 0.9,
        search_domain_filter: ["perplexity.ai"],
        return_citations: true,
        stream: false
      })
    });

    if (!response.ok) {
      throw new Error(`Perplexity API error: ${response.status} ${response.statusText}`);
    }

    const data: PerplexityResponse = await response.json();
    
    // Extract the insights, readiness score, and key observations
    const parsedResponse = parseAiResponse(data.choices[0].message.content);
    
    return {
      ...parsedResponse,
      citations: data.citations || []
    };
  } catch (error) {
    console.error('Error getting AI insights:', error);
    return {
      response: 'We encountered an issue generating AI insights. Please try again later.',
      readinessScore: 50,
      keyObservations: [
        'Based on the information provided, we can see you have specific technical challenges',
        'Your current technology infrastructure has both strengths and limitations',
        'There may be opportunities to improve your data management approach',
        'Your team\'s experience with technology appears to be a key factor'
      ],
      citations: []
    };
  }
}

function createPrompt(assessment: FullAssessment): string {
  return `
I need an analysis of the technological landscape and digital transformation challenges for a ${assessment.company.companySize} company in the ${assessment.company.industry} industry based in ${assessment.company.country}.

COMPANY PROFILE:
- Industry: ${assessment.company.industry}
- Size: ${assessment.company.companySize}
- Role of respondent: ${assessment.company.role}
- Country: ${assessment.company.country}

TECHNOLOGY STACK:
- Deployment type: ${assessment.techStack.deploymentType}
- Main systems: ${Array.isArray(assessment.techStack.mainSystems) ? assessment.techStack.mainSystems.join(', ') : JSON.stringify(assessment.techStack.mainSystems)}
- Custom systems: ${assessment.techStack.customSystems ? 'Yes' : 'No'}
- Data management approach: ${assessment.techStack.dataManagement}

PAIN POINTS:
- Technical challenges: ${Array.isArray(assessment.painPoints.technicalChallenges) ? assessment.painPoints.technicalChallenges.join(', ') : JSON.stringify(assessment.painPoints.technicalChallenges)}
- Top priority to address: ${assessment.painPoints.priority}
- Business impact: ${assessment.painPoints.businessImpact}
- Previous solution attempts: ${assessment.painPoints.previousAttempts}

AI FAMILIARITY:
- Familiarity level (1-5): ${assessment.aiFamiliarity.familiarity}
- Current AI uses: ${Array.isArray(assessment.aiFamiliarity.currentUses) ? assessment.aiFamiliarity.currentUses.join(', ') : JSON.stringify(assessment.aiFamiliarity.currentUses)}
- AI capabilities of interest: ${Array.isArray(assessment.aiFamiliarity.interests) ? assessment.aiFamiliarity.interests.join(', ') : JSON.stringify(assessment.aiFamiliarity.interests)}
- AI concerns: ${Array.isArray(assessment.aiFamiliarity.concerns) ? assessment.aiFamiliarity.concerns.join(', ') : JSON.stringify(assessment.aiFamiliarity.concerns)}

Please provide:
1. An AI readiness score (0-100) based on their current technology setup and challenges
2. An analysis of their current technological situation (without suggesting solutions)
3. 3-4 key observations about their specific challenges and pain points
4. Industry context for their situation, referencing public information, industry reports, or research

Format the response as:
AI READINESS SCORE: [Score/100]

ANALYSIS:
[Brief analysis text - focus on understanding their situation, not suggesting solutions]

KEY OBSERVATIONS:
- [Observation 1]
- [Observation 2]
- [Observation 3]
- [Observation 4 if applicable]

INDUSTRY CONTEXT:
[Brief industry context with references to public information sources]
`;
}

function parseAiResponse(content: string): {
  response: string;
  readinessScore: number;
  keyObservations: string[];
} {
  // Default values
  let readinessScore = 50;
  let keyObservations: string[] = [];
  
  // Extract readiness score
  const scoreMatch = content.match(/AI READINESS SCORE:\s*(\d+)/i);
  if (scoreMatch && scoreMatch[1]) {
    readinessScore = parseInt(scoreMatch[1], 10);
  }
  
  // Extract key observations
  const observationsSection = content.match(/KEY OBSERVATIONS:([\s\S]*?)(?:\n\n|$)/i);
  if (observationsSection && observationsSection[1]) {
    keyObservations = observationsSection[1]
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.startsWith('-') || line.startsWith('*'))
      .map(line => line.replace(/^[-*]\s+/, ''))
      .filter(line => line.length > 0);
  }
  
  // If no observations were extracted, provide default ones
  if (keyObservations.length === 0) {
    keyObservations = [
      'Your technology infrastructure has specific characteristics that impact your operations',
      'Your technical challenges appear to be common in your industry',
      'Your approach to data management affects your overall technology effectiveness',
      'Your team\'s familiarity with advanced technologies is a significant factor'
    ];
  }
  
  return {
    response: content,
    readinessScore,
    keyObservations
  };
}
