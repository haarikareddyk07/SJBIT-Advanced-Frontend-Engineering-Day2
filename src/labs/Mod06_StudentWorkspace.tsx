import React, { useState, useEffect } from 'react';

export const Mod06_StudentWorkspace: React.FC = () => {

  const [moisture, setMoisture] = useState(80);
  const [monitoring, setMonitoring] = useState(false);
  const [cleanups, setCleanups] = useState(0);
  const [message, setMessage] = useState('Your plant is healthy!');

  // Automatic moisture monitoring
  useEffect(() => {

    if (!monitoring || moisture <= 0) return;

    const interval = setInterval(() => {
      setMoisture(prev => Math.max(prev - 1, 0));
    }, 1000);

    return () => {
      clearInterval(interval);
      setCleanups(prev => prev + 1);
    };

  }, [monitoring, moisture === 0]);

  // Update plant status and browser tab
  useEffect(() => {

    if (moisture <= 20) {
      setMessage('🚨 Your plant needs water!');
    } else if (moisture <= 50) {
      setMessage('⚠️ Soil moisture is getting low.');
    } else {
      setMessage('🌿 Your plant is healthy!');
    }

    document.title = `PlantCare | ${moisture}% Moisture`;

    return () => {
      document.title = 'React Workshop';
    };

  }, [moisture]);

  // Water the plant
  const waterPlant = () => {
    setMoisture(100);
    setMessage('💧 Plant watered successfully!');
  };

  // Reset monitor
  const resetMonitor = () => {
    setMonitoring(false);
    setMoisture(80);
  };

  return (
    <div style={{
      background: '#e8f5e9',
      minHeight: '100vh',
      padding: 25,
      fontFamily: 'Arial',
      color: '#1b4332'
    }}>

      {/* Header */}
      <div style={{
        background: '#14532d',
        color: 'white',
        padding: 25,
        borderRadius: 20,
        textAlign: 'center'
      }}>
        <h1>🌿 PlantCare</h1>
        <p>Smart Plant Health Monitoring System</p>
      </div>

      {/* Main Plant Card */}
      <div style={{
        background: 'white',
        maxWidth: 450,
        margin: '30px auto',
        padding: 30,
        borderRadius: 22,
        textAlign: 'center',
        boxShadow: '0 5px 20px #0001'
      }}>

        <div style={{ fontSize: 90 }}>
          🪴
        </div>

        <h2>My Indoor Plant</h2>

        <p style={{ color: '#64748b' }}>
          Soil Moisture Level
        </p>

        <h1 style={{
          fontSize: 65,
          color: moisture <= 20 ? '#dc2626' : '#16a34a'
        }}>
          {moisture}%
        </h1>

        {/* Moisture Progress */}
        <div style={{
          background: '#d1fae5',
          height: 18,
          borderRadius: 20,
          overflow: 'hidden'
        }}>
          <div style={{
            background: moisture <= 20 ? '#dc2626' : '#16a34a',
            width: `${moisture}%`,
            height: '100%',
            transition: 'width 0.3s'
          }} />
        </div>

        <h3 style={{ marginTop: 25 }}>
          {message}
        </h3>

        <p>
          Monitoring: {monitoring ? '🟢 Active' : '⏸ Paused'}
        </p>

        {/* Controls */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 10,
          flexWrap: 'wrap',
          marginTop: 25
        }}>

          <button
            onClick={() => setMonitoring(true)}
            disabled={monitoring || moisture === 0}
            style={{
              background: '#15803d',
              color: 'white',
              padding: 12,
              border: 'none',
              borderRadius: 9,
              cursor: 'pointer'
            }}
          >
            ▶ Start
          </button>

          <button
            onClick={() => setMonitoring(false)}
            disabled={!monitoring}
            style={{
              background: '#d97706',
              color: 'white',
              padding: 12,
              border: 'none',
              borderRadius: 9,
              cursor: 'pointer'
            }}
          >
            ⏸ Pause
          </button>

          <button
            onClick={waterPlant}
            style={{
              background: '#0284c7',
              color: 'white',
              padding: 12,
              border: 'none',
              borderRadius: 9,
              cursor: 'pointer'
            }}
          >
            💧 Water Plant
          </button>

          <button
            onClick={resetMonitor}
            style={{
              background: '#475569',
              color: 'white',
              padding: 12,
              border: 'none',
              borderRadius: 9,
              cursor: 'pointer'
            }}
          >
            ↻ Reset
          </button>

        </div>
      </div>

      {/* System Monitor */}
      <div style={{
        background: '#14532d',
        color: 'white',
        maxWidth: 450,
        margin: 'auto',
        padding: 25,
        borderRadius: 18,
        textAlign: 'center'
      }}>

        <h2>⚙️ System Monitor</h2>

        <h1 style={{ fontSize: 45 }}>
          {cleanups}
        </h1>

        <p>Effect Cleanups Executed</p>

        <hr style={{ borderColor: '#4ade80' }} />

        <p>✓ Automatic Monitoring</p>
        <p>✓ Browser Title Updates</p>
        <p>✓ Interval Cleanup Enabled</p>

      </div>

      <p style={{
        textAlign: 'center',
        color: '#64748b',
        marginTop: 30
      }}>
        PLANTCARE © 2026 | Keep Your Plants Alive 🌱
      </p>

    </div>
  );
};