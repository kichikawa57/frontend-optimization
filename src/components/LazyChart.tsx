import React from 'react'

const generateChartData = () => {
  return Array.from({ length: 50 }, (_, i) => ({
    x: i,
    y: Math.floor(Math.random() * 100)
  }))
}

const LazyChart: React.FC = () => {
  const data = generateChartData()

  return (
    <div style={{ 
      border: '1px solid #007acc', 
      padding: '20px', 
      margin: '10px 0',
      borderRadius: '8px',
      backgroundColor: '#f0f8ff'
    }}>
      <h2>Lazy Loaded Chart</h2>
      <p>This is a simulated chart component that would normally be heavy.</p>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(10, 1fr)', 
        gap: '2px',
        marginTop: '10px'
      }}>
        {data.map((point, i) => (
          <div 
            key={i}
            style={{ 
              height: `${point.y}px`,
              backgroundColor: '#007acc',
              minHeight: '10px'
            }}
            title={`Point ${i}: ${point.y}`}
          />
        ))}
      </div>
    </div>
  )
}

export default LazyChart