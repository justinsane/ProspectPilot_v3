import { useState } from 'react';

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

interface ResultsDisplayProps {
  result: AnalysisResult;
}

export default function ResultsDisplay({ result }: ResultsDisplayProps) {
  const [activeTab, setActiveTab] = useState<
    'combined' | 'holdings' | 'adv' | 'raw'
  >('combined');

  const tabs = [
    { id: 'combined', label: 'Combined Analysis' },
    { id: 'holdings', label: '13-F Holdings' },
    { id: 'adv', label: 'ADV Part 2A' },
    { id: 'raw', label: 'Raw Analysis' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'holdings':
        return (
          <div className='prose max-w-none'>
            <h3 className='text-lg font-semibold mb-4'>
              13-F Holdings Analysis
            </h3>
            <div className='whitespace-pre-wrap text-gray-700'>
              {result.holdings_analysis}
            </div>
          </div>
        );
      case 'adv':
        return (
          <div className='prose max-w-none'>
            <h3 className='text-lg font-semibold mb-4'>ADV Part 2A Analysis</h3>
            <div className='whitespace-pre-wrap text-gray-700'>
              {result.adv_analysis}
            </div>
          </div>
        );
      case 'raw':
        return (
          <div className='prose max-w-none'>
            <h3 className='text-lg font-semibold mb-4'>Complete Analysis</h3>
            <div className='whitespace-pre-wrap text-gray-700'>
              {result.raw_analysis}
            </div>
          </div>
        );
      default:
        return (
          <div className='prose max-w-none'>
            <h3 className='text-lg font-semibold mb-4'>Combined Analysis</h3>
            <div className='bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6'>
              <h4 className='font-semibold text-blue-900 mb-2'>
                RIA Information
              </h4>
              <p className='text-blue-800'>
                <strong>Name:</strong> {result.structured_data.ria_name}
                <br />
                <strong>Location:</strong> {result.structured_data.location}
              </p>
            </div>
            <div className='whitespace-pre-wrap text-gray-700'>
              {result.raw_analysis}
            </div>
          </div>
        );
    }
  };

  return (
    <div className='mt-8 bg-white rounded-lg shadow-md'>
      <div className='border-b border-gray-200'>
        <nav className='flex space-x-8 px-6'>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      <div className='p-6'>{renderContent()}</div>
    </div>
  );
}
