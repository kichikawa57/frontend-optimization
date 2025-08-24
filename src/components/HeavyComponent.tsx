import React from 'react'

const heavyCalculation = () => {
  let result = 0
  for (let i = 0; i < 1000000; i++) {
    result += Math.random()
  }
  return result
}

const HeavyComponent: React.FC = () => {
  const result = heavyCalculation()

  return (
    <div style={{ 
      border: '1px solid #ccc', 
      padding: '20px', 
      margin: '10px 0',
      borderRadius: '8px',
      backgroundColor: '#f9f9f9'
    }}>
      <h2>Heavy Component</h2>
      <p>This component performs heavy calculations on mount.</p>
      <p>Calculation result: {result.toFixed(2)}</p>
      <div>
        {Array.from({ length: 100 }, (_, i) => (
          <div key={i} style={{ padding: '2px' }}>
            Item {i + 1}: {Math.random().toFixed(4)}
          </div>
        ))}
      </div>
    </div>
  )
}

export default HeavyComponent