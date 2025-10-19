import { useState } from 'react';

interface RIASearchFormProps {
  onSearch: (name: string, city?: string, state?: string) => void;
  disabled: boolean;
}

export default function RIASearchForm({
  onSearch,
  disabled,
}: RIASearchFormProps) {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSearch(
        name.trim(),
        city.trim() || undefined,
        state.trim() || undefined
      );
    }
  };

  return (
    <div className='bg-white rounded-lg shadow-md p-6'>
      <form onSubmit={handleSubmit} className='space-y-4'>
        <div>
          <label
            htmlFor='name'
            className='block text-sm font-medium text-gray-700 mb-2'
          >
            RIA Name *
          </label>
          <input
            type='text'
            id='name'
            value={name}
            onChange={e => setName(e.target.value)}
            required
            disabled={disabled}
            className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100'
            placeholder='e.g., Parallel Advisors'
          />
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
          <div>
            <label
              htmlFor='city'
              className='block text-sm font-medium text-gray-700 mb-2'
            >
              City (optional)
            </label>
            <input
              type='text'
              id='city'
              value={city}
              onChange={e => setCity(e.target.value)}
              disabled={disabled}
              className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100'
              placeholder='e.g., San Francisco'
            />
          </div>

          <div>
            <label
              htmlFor='state'
              className='block text-sm font-medium text-gray-700 mb-2'
            >
              State (optional)
            </label>
            <input
              type='text'
              id='state'
              value={state}
              onChange={e => setState(e.target.value)}
              disabled={disabled}
              className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100'
              placeholder='e.g., CA'
            />
          </div>
        </div>

        <button
          type='submit'
          disabled={disabled || !name.trim()}
          className='w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed'
        >
          {disabled ? 'Analyzing...' : 'Analyze RIA'}
        </button>
      </form>
    </div>
  );
}
