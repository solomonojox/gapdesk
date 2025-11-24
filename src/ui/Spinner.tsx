import React from 'react';

const Spinner: React.FC = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#344054B2] bg-opacity-50">
      <div className="relative w-12 h-12">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              top: '50%',
              left: '50%',
              transform: `rotate(${i * 30 - 90}deg) translate(20px)`,
              transformOrigin: 'center',
              animation: `spinFade 1.2s linear infinite`,
              animationDelay: `${i * 0.1}s`,
              backgroundColor: i === 0 ? '#5A38FD' : '#fff',
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes spinFade {
          0%, 39%, 100% {
            opacity: 0.3;
          }
          40% {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default Spinner;
