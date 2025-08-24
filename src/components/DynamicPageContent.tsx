'use client'

import { useState, useEffect } from 'react'

export default function DynamicPageContent() {
  const [data, setData] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setData(['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5'])
      setLoading(false)
    }

    loadData()
  }, [])

  return (
    <div style={{ padding: '20px' }}>
      <h1>Dynamic Page Content</h1>
      <p>This entire page content is loaded dynamically!</p>
      
      <div style={{ marginTop: '20px' }}>
        <h2>Dynamic Data</h2>
        {loading ? (
          <p>Loading data...</p>
        ) : (
          <ul>
            {data.map((item, index) => (
              <li key={index} style={{ margin: '10px 0' }}>
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f0f0f0', borderRadius: '5px' }}>
        <h3>Performance Benefits</h3>
        <ul>
          <li>このページのコードは初期バンドルに含まれません</li>
          <li>このページにアクセスした時のみロードされます</li>
          <li>初期ページロード時間が短縮されます</li>
        </ul>
      </div>
    </div>
  )
}