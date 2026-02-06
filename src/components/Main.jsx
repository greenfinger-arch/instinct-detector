import React from 'react';

const Main = ({ onStart }) => {
  return (
    <div style={{ 
      backgroundColor: '#001F3F', 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      color: 'white',
      fontFamily: 'sans-serif'
    }}>
      <h2 style={{ color: '#60A5FA', letterSpacing: '0.2em' }}>본능 탐지기</h2>
      <h1 style={{ fontSize: '2.5rem', margin: '10px 0' }}>전설의 동물을 찾아서</h1>
      <p style={{ color: '#9CA3AF', textAlign: 'center', marginBottom: '40px' }}>
        당신 속에 숨죽이고 있는 야성을 깨우세요.<br />
        나침반의 바늘이 당신의 본질을 가리킵니다.
      </p>

      <button 
        onClick={onStart}
        style={{
          padding: '15px 40px',
          backgroundColor: 'transparent',
          border: '1px solid #60A5FA',
          color: '#60A5FA',
          borderRadius: '50px',
          fontSize: '1.1rem',
          cursor: 'pointer',
          fontWeight: 'bold'
        }}
      >
        탐험 시작하기
      </button>

      <div style={{ marginTop: '50px', fontSize: '10px', color: '#4B5563' }}>
        © 2026 THE NAVIGATOR ARCHIVE
      </div>
    </div>
  );
};

export default Main;