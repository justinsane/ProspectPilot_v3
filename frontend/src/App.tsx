import { useState } from 'react';
import RIASearchForm from './components/RIASearchForm';
import ResultsDisplay from './components/ResultsDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import { analyzeRIA } from './services/api';

interface AnalysisResult {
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

function App() {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (name: string, city?: string, state?: string) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const analysis = await analyzeRIA(name, city, state);
      setResult(analysis);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-gray-50'>
      <div className='container mx-auto px-4 py-8'>
        <div className='max-w-4xl mx-auto'>
          <h1 className='text-3xl font-bold text-gray-900 mb-8 text-center'>
            RIA Lead Scorer
          </h1>

          <RIASearchForm onSearch={handleSearch} disabled={loading} />

          {loading && <LoadingSpinner />}

          {error && (
            <div className='mt-6 p-4 bg-red-50 border border-red-200 rounded-md'>
              <p className='text-red-800'>{error}</p>
            </div>
          )}

          {result && <ResultsDisplay result={result} />}
        </div>
      </div>
    </div>
  );
}

export default App;
