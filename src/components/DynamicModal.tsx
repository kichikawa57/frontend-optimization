import React from 'react'

interface DynamicModalProps {
  onClose: () => void
}

const DynamicModal: React.FC<DynamicModalProps> = ({ onClose }) => {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '8px',
        maxWidth: '500px',
        width: '90%',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
      }}>
        <h2>Dynamic Modal</h2>
        <p>This modal is loaded dynamically when needed.</p>
        <p>It includes some complex content that would increase bundle size if loaded upfront:</p>
        <ul>
          {Array.from({ length: 10 }, (_, i) => (
            <li key={i}>Feature {i + 1}: {Math.random().toFixed(6)}</li>
          ))}
        </ul>
        <button 
          onClick={onClose}
          style={{
            padding: '10px 20px',
            backgroundColor: '#007acc',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            marginTop: '20px'
          }}
        >
          Close Modal
        </button>
      </div>
    </div>
  )
}

export default DynamicModal