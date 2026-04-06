import type {
  AssessmentSession,
  AssessmentResponse,
  AssessmentInstrument,
  AssessmentInterpretation,
  AssessmentType,
  AssessmentDomain
} from '@/types/assessment-instrument';

export class AssessmentScorer {
  private instrument: AssessmentInstrument;

  constructor(instrument: AssessmentInstrument) {
    this.instrument = instrument;
  }

  /**
   * Score an individual item response
   */
  scoreItem(itemId: string, response: string | number | boolean | string[]): number {
    const item = this.instrument.items.find(i => i.id === itemId);
    if (!item) {
      throw new Error(`Item ${itemId} not found in instrument ${this.instrument.id}`);
    }

    // Handle different response types
    if (typeof response === 'string' && item.acceptableAnswers) {
      const normalizedResponse = response.toLowerCase().trim();
      const isAcceptable = item.acceptableAnswers.some(answer =>
        answer.toLowerCase() === normalizedResponse
      );

      if (isAcceptable) {
        return item.maxScore;
      }
      return 0;
    }

    if (typeof response === 'number') {
      return Math.min(response, item.maxScore);
    }

    if (typeof response === 'boolean') {
      return response ? item.maxScore : 0;
    }

    if (Array.isArray(response) && item.acceptableAnswers) {
      let score = 0;
      response.forEach(resp => {
        if (item.acceptableAnswers!.includes(resp.toLowerCase())) {
          score += 1;
        }
      });
      return Math.min(score, item.maxScore);
    }

    return 0;
  }

  /**
   * Calculate domain scores from responses
   */
  calculateDomainScores(responses: AssessmentResponse[]): Record<AssessmentDomain, { score: number; maxScore: number }> {
    const domainScores: Record<string, { score: number; maxScore: number }> = {};

    // Initialize domain scores
    this.instrument.domains.forEach(domain => {
      domainScores[domain] = { score: 0, maxScore: 0 };
    });

    // Calculate scores for each domain
    responses.forEach(response => {
      const item = this.instrument.items.find(i => i.id === response.itemId);
      if (item) {
        domainScores[item.domain].score += response.score;
        domainScores[item.domain].maxScore += item.maxScore;
      }
    });

    return domainScores as Record<AssessmentDomain, { score: number; maxScore: number }>;
  }

  /**
   * Calculate total score from responses
   */
  calculateTotalScore(responses: AssessmentResponse[]): number {
    return responses.reduce((total, response) => total + response.score, 0);
  }

  /**
   * Get assessment interpretation based on score
   */
  getInterpretation(totalScore: number): AssessmentInterpretation {
    const { cutoffScores, sensitivity, specificity } = this.instrument;

    let level: AssessmentInterpretation['level'];
    let cutoffScore: number;
    let sens: number;
    let spec: number;
    let description: string;
    let recommendations: string[];

    if (totalScore >= cutoffScores.normal) {
      level = 'normal';
      cutoffScore = cutoffScores.normal;
      sens = sensitivity.mci;
      spec = specificity.mci;
      description = 'Score within normal limits for age and education level.';
      recommendations = [
        'Continue with normal activities',
        'Maintain healthy lifestyle',
        'Regular follow-up if concerns arise'
      ];
    } else if (totalScore >= cutoffScores.mildImpairment) {
      level = 'mild-impairment';
      cutoffScore = cutoffScores.mildImpairment;
      sens = sensitivity.mci;
      spec = specificity.mci;
      description = 'Score suggests possible mild cognitive impairment.';
      recommendations = [
        'Further comprehensive evaluation recommended',
        'Consider neuropsychological testing',
        'Review medications and medical conditions',
        'Lifestyle modifications may be beneficial'
      ];
    } else if (totalScore >= cutoffScores.moderateImpairment) {
      level = 'moderate-impairment';
      cutoffScore = cutoffScores.moderateImpairment;
      sens = sensitivity.dementia;
      spec = specificity.dementia;
      description = 'Score suggests moderate cognitive impairment.';
      recommendations = [
        'Comprehensive medical evaluation urgently needed',
        'Referral to memory clinic or neurologist',
        'Consider brain imaging and laboratory tests',
        'Family support and safety planning important'
      ];
    } else {
      level = 'severe-impairment';
      cutoffScore = cutoffScores.moderateImpairment;
      sens = sensitivity.dementia;
      spec = specificity.dementia;
      description = 'Score indicates severe cognitive impairment.';
      recommendations = [
        'Immediate comprehensive medical evaluation',
        'Specialist referral required',
        'Safety assessment and planning',
        'Consider care coordination and support services'
      ];
    }

    return {
      level,
      cutoffScore,
      sensitivity: sens,
      specificity: spec,
      description,
      recommendations
    };
  }

  /**
   * Process a complete assessment session
   */
  processSession(session: Omit<AssessmentSession, 'totalScore' | 'domainScores' | 'interpretation'>): AssessmentSession {
    const totalScore = this.calculateTotalScore(session.responses);
    const domainScores = this.calculateDomainScores(session.responses);
    const interpretation = this.getInterpretation(totalScore);

    return {
      ...session,
      totalScore,
      domainScores,
      interpretation
    };
  }

  /**
   * Generate assessment report
   */
  generateReport(session: AssessmentSession): string {
    const report = [`${this.instrument.name} Assessment Report`];
    report.push('='.repeat(report[0].length));
    report.push('');

    report.push(`Date: ${session.startTime.toLocaleDateString()}`);
    report.push(`Duration: ${session.endTime ? Math.round((session.endTime.getTime() - session.startTime.getTime()) / 1000 / 60) : 'N/A'} minutes`);
    report.push('');

    report.push(`Total Score: ${session.totalScore}/${session.maxPossibleScore}`);
    report.push(`Performance Level: ${session.interpretation?.level.replace('-', ' ').toUpperCase()}`);
    report.push('');

    report.push('Domain Scores:');
    Object.entries(session.domainScores).forEach(([domain, scores]) => {
      const percentage = Math.round((scores.score / scores.maxScore) * 100);
      report.push(`  ${domain.charAt(0).toUpperCase() + domain.slice(1)}: ${scores.score}/${scores.maxScore} (${percentage}%)`);
    });
    report.push('');

    if (session.interpretation) {
      report.push('Interpretation:');
      report.push(session.interpretation.description);
      report.push('');

      report.push('Recommendations:');
      session.interpretation.recommendations.forEach(rec => {
        report.push(`• ${rec}`);
      });
    }

    return report.join('\n');
  }
}

/**
 * Utility function to create a new assessment session
 */
export function createAssessmentSession(
  type: AssessmentType,
  userId?: string
): Omit<AssessmentSession, 'totalScore' | 'domainScores' | 'interpretation' | 'endTime'> {
  return {
    id: `${type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    type,
    startTime: new Date(),
    responses: [],
    maxPossibleScore: 0, // Will be set based on instrument
    userId
  };
}

/**
 * Utility function to create an assessment response
 */
export function createAssessmentResponse(
  itemId: string,
  response: string | number | boolean | string[],
  score: number,
  timeSpent: number
): AssessmentResponse {
  return {
    itemId,
    response,
    score,
    timeSpent,
    timestamp: new Date()
  };
}