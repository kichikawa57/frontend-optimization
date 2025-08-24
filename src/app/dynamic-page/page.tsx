'use client'

import dynamic from 'next/dynamic'

const DynamicPageContent = dynamic(() => import('@/components/DynamicPageContent'), {
  loading: () => (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Dynamic Page</h1>
      <p>Loading page content...</p>
    </div>
  ),
})

export default function DynamicPage() {
  return <DynamicPageContent />
}