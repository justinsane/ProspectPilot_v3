const API_BASE_URL = 'http://localhost:8000';

export interface AnalysisResult {
  raw_analysis: string;
  structured_data: {
    ria_name: string;
    location: string;
    holdings_analysis: string;
    adv_analysis: string;
  };
  holdings_analysis: string;
  adv_analysis: string;
}

export async function analyzeRIA(
  name: string,
  city?: string,
  state?: string
): Promise<AnalysisResult> {
  const response = await fetch(`${API_BASE_URL}/api/score-ria`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name,
      city,
      state,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.detail || `HTTP error! status: ${response.status}`
    );
  }

  return response.json();
}
