import React from 'react'

/**
 * Test component to verify Tailwind CSS classes work correctly
 */
export const TailwindTest: React.FC = () => {
  return (
    <div className="bg-primary-500 text-white p-4 rounded-lg">
      <h1 className="text-2xl font-bold">Tailwind CSS Test</h1>
      <p className="text-sm font-normal mt-2">
        This component uses Tailwind classes to verify the configuration works.
      </p>
      <div className="mt-4 flex gap-2">
        <span className="bg-success text-white px-3 py-1 rounded">Success</span>
        <span className="bg-warning text-white px-3 py-1 rounded">Warning</span>
        <span className="bg-error text-white px-3 py-1 rounded">Error</span>
        <span className="bg-info text-white px-3 py-1 rounded">Info</span>
      </div>
      <div className="mt-4">
        <div className="w-4 h-4 bg-primary-500 rounded-full animate-pulse-dot"></div>
      </div>
    </div>
  )
}
