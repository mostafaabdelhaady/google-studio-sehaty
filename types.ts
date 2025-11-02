
export interface AnalysisComponent {
  component: string;
  value: string;
  description: string;
  penalty?: number;
  bonus?: number;
}

export interface NegativeComponent extends AnalysisComponent {
  severity: 'sever' | 'high' | 'moderate' | 'low';
  penalty: number;
}

export interface PositiveComponent extends AnalysisComponent {
  severity: 'good' | 'moderate';
  bonus: number;
}

export interface QuestionableComponent extends AnalysisComponent {
  severity: 'ambiguous' | 'moderate_concern';
  penalty: number;
}

export interface AnalysisResponse {
  productName: string;
  analysisConfidence: {
    productIdentification: string;
    ocrAccuracy: string;
    dataSource: string;
  };
  overallScore: number;
  verdict: string;
  summary: string;
  negatives: NegativeComponent[];
  positives: PositiveComponent[];
  questionable: QuestionableComponent[];
}
