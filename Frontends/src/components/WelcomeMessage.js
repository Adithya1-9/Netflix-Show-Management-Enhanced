import React from 'react';

const WelcomeMessage = ({ user }) => {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="card" style={{ 
      background: 'linear-gradient(45deg, #e50914, #ff1744)', 
      textAlign: 'center',
      marginBottom: '2rem'
    }}>
      <h2>{getGreeting()}, {user?.name}! 👋</h2>
      <p>Welcome back to Netflix Management System</p>
      {user?.role === 'admin' && (
        <p style={{ marginTop: '0.5rem', opacity: '0.9' }}>
          🔑 You have administrator privileges
        </p>
      )}
    </div>
  );
};

export default WelcomeMessage;