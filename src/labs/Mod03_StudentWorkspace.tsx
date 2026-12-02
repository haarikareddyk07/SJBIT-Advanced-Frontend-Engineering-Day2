import React, { useState } from 'react';

export const Mod03_StudentWorkspace: React.FC = () => {
  const [likes, setLikes] = useState(0);
  const [activities, setActivities] = useState<string[]>([
    '✨ Welcome to VibeShare!'
  ]);

  const addLike = () => {
    setLikes(prev => prev + 1);
    setActivities(prev => ['❤️ You liked the post', ...prev]);
  };

  const batchLikes = () => {
    setLikes(prev => prev + 3);
    setActivities(prev => ['🔥 You added 3 likes!', ...prev]);
  };

  const reset = () => {
    setLikes(0);
    setActivities(['🔄 Activity feed reset']);
  };

  return (
    <div style={{
      background: '#111827',
      minHeight: '100vh',
      padding: 25,
      fontFamily: 'Arial',
      color: 'white'
    }}>

      <div style={{
        background: 'linear-gradient(120deg, #7c3aed, #ec4899)',
        padding: 22,
        borderRadius: 18,
        textAlign: 'center'
      }}>
        <h1>💜 VibeShare</h1>
        <p>Share Moments. Spread Happiness.</p>
      </div>

      <div style={{
        background: '#1f2937',
        padding: 22,
        margin: '25px auto',
        maxWidth: 450,
        borderRadius: 18,
        textAlign: 'center'
      }}>
        <h2>📸 Today's Moments</h2>

        <div style={{
          background: 'linear-gradient(135deg, #f97316, #ec4899, #8b5cf6)',
          padding: 65,
          borderRadius: 15,
          fontSize: 65
        }}>
          🌅
        </div>

        <h3>Beautiful Sunset 🌇</h3>
        <p style={{ color: '#cbd5e1' }}>
          Enjoying the little moments of life!
        </p>

        <h2 style={{ color: '#f472b6' }}>
          ❤️ {likes} Likes
        </h2>

        <button onClick={addLike} style={{
          background: '#ec4899',
          color: 'white',
          border: 'none',
          padding: 12,
          borderRadius: 10,
          margin: 5,
          cursor: 'pointer'
        }}>
          ❤️ Like Post
        </button>

        <button onClick={batchLikes} style={{
          background: '#7c3aed',
          color: 'white',
          border: 'none',
          padding: 12,
          borderRadius: 10,
          margin: 5,
          cursor: 'pointer'
        }}>
          🚀 +3 Batch Likes
        </button>
      </div>

      <div style={{
        background: '#1f2937',
        padding: 22,
        borderRadius: 18,
        maxWidth: 450,
        margin: 'auto'
      }}>
        <h2>📡 Recent Activity</h2>

        {activities.map((activity, index) => (
          <p key={index} style={{
            background: '#374151',
            padding: 12,
            borderRadius: 8,
            margin: 8
          }}>
            {activity}
          </p>
        ))}

        <button onClick={reset} style={{
          background: '#dc2626',
          color: 'white',
          border: 'none',
          padding: 12,
          borderRadius: 10,
          marginTop: 12,
          cursor: 'pointer'
        }}>
          🔄 Reset App
        </button>
      </div>

    </div>
  );
};