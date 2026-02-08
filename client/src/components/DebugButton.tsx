'use client';

export default function DebugButton() {
  return (
    <button 
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        zIndex: '9999',
        backgroundColor: 'purple',
        color: 'white',
        padding: '15px 25px',
        border: 'none',
        borderRadius: '5px',
        fontSize: '20px',
        fontWeight: 'bold',
        cursor: 'pointer'
      }}
      onClick={() => alert('Debugging button clicked!')}
    >
      DEBUG BUTTON
    </button>
  );
}
