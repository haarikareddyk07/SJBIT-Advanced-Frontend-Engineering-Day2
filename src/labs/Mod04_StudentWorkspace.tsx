import React, { useState } from 'react';

type Notification = {
  id: number;
  title: string;
  message: string;
  time: string;
  read: boolean;
  icon: string;
};

export const Mod04_StudentWorkspace: React.FC = () => {

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      title: 'Assignment Reminder',
      message: 'Your React assignment is due tomorrow.',
      time: '10 minutes ago',
      read: false,
      icon: '📚'
    },
    {
      id: 2,
      title: 'New Message',
      message: 'You received a new message from your teammate.',
      time: '30 minutes ago',
      read: false,
      icon: '💬'
    },
    {
      id: 3,
      title: 'Workshop Update',
      message: 'Your frontend workshop schedule has been updated.',
      time: '1 hour ago',
      read: true,
      icon: '🎯'
    },
    {
      id: 4,
      title: 'Project Submission',
      message: 'Your project submission was successful.',
      time: 'Yesterday',
      read: true,
      icon: '✅'
    }
  ]);

  const [selected, setSelected] = useState<number | null>(null);
  const [activity, setActivity] = useState('Welcome! Check your notifications.');

  // Parent card click
  const openNotification = (
    e: React.MouseEvent<HTMLDivElement>,
    id: number
  ) => {
    setSelected(id);

    setNotifications(prev =>
      prev.map(n =>
        n.id === id ? { ...n, read: true } : n
      )
    );

    setActivity('📩 Notification opened');
  };

  // Child button click
  const markUnread = (
    e: React.MouseEvent<HTMLButtonElement>,
    id: number
  ) => {
    e.stopPropagation();

    setNotifications(prev =>
      prev.map(n =>
        n.id === id ? { ...n, read: !n.read } : n
      )
    );

    setActivity('🔔 Notification status changed');
  };

  // Delete button click
  const deleteNotification = (
    e: React.MouseEvent<HTMLButtonElement>,
    id: number
  ) => {
    e.stopPropagation();

    setNotifications(prev =>
      prev.filter(n => n.id !== id)
    );

    if (selected === id) {
      setSelected(null);
    }

    setActivity('🗑️ Notification deleted');
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div style={{
      background: '#f5f3ff',
      minHeight: '100vh',
      padding: 30,
      fontFamily: 'Arial'
    }}>

      {/* Header */}
      <div style={{
        background: '#4c1d95',
        color: 'white',
        padding: 25,
        borderRadius: 18,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap'
      }}>
        <div>
          <h1>🔔 NotifyMe</h1>
          <p>Your personal notification dashboard</p>
        </div>

        <div style={{
          background: '#7c3aed',
          padding: 15,
          borderRadius: 12,
          textAlign: 'center'
        }}>
          <h2 style={{ margin: 0 }}>{unreadCount}</h2>
          <small>Unread</small>
        </div>
      </div>

      {/* Activity */}
      <div style={{
        background: 'white',
        padding: 15,
        marginTop: 20,
        borderRadius: 12,
        color: '#5b21b6'
      }}>
        <b>Recent Activity:</b> {activity}
      </div>

      {/* Notifications */}
      <h2 style={{ color: '#4c1d95', marginTop: 30 }}>
        Your Notifications
      </h2>

      {notifications.length === 0 && (
        <p style={{ textAlign: 'center', color: '#777' }}>
          No notifications available!
        </p>
      )}

      {notifications.map(n => (
        <div
          key={n.id}
          onClick={(e) => openNotification(e, n.id)}
          style={{
            background: 'white',
            padding: 20,
            marginBottom: 15,
            borderRadius: 14,
            display: 'flex',
            alignItems: 'center',
            gap: 15,
            borderLeft: n.read
              ? '5px solid #d1d5db'
              : '5px solid #7c3aed',
            boxShadow: '0 3px 10px #0001',
            cursor: 'pointer'
          }}
        >

          <div style={{ fontSize: 30 }}>
            {n.icon}
          </div>

          <div style={{ flex: 1 }}>
            <h3 style={{
              margin: '0 0 7px',
              color: '#312e81'
            }}>
              {n.title}
            </h3>

            <p style={{
              margin: '0 0 7px',
              color: '#666'
            }}>
              {n.message}
            </p>

            <small style={{ color: '#999' }}>
              {n.time}
            </small>

            <p style={{
              color: n.read ? '#16a34a' : '#7c3aed',
              fontSize: 12,
              fontWeight: 'bold',
              marginBottom: 0
            }}>
              {n.read ? '✓ READ' : '● UNREAD'}
            </p>
          </div>

          {/* Child buttons */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 8
          }}>

            <button
              onClick={(e) => markUnread(e, n.id)}
              style={{
                background: '#ede9fe',
                color: '#5b21b6',
                border: 'none',
                padding: 9,
                borderRadius: 8,
                cursor: 'pointer'
              }}
            >
              {n.read ? 'Mark Unread' : 'Mark Read'}
            </button>

            <button
              onClick={(e) => deleteNotification(e, n.id)}
              style={{
                background: '#fee2e2',
                color: '#dc2626',
                border: 'none',
                padding: 9,
                borderRadius: 8,
                cursor: 'pointer'
              }}
            >
              Delete
            </button>

          </div>

        </div>
      ))}

      {/* Selected Notification */}
      {selected !== null && notifications.some(n => n.id === selected) && (
        <div style={{
          background: '#ddd6fe',
          padding: 20,
          borderRadius: 14,
          marginTop: 20,
          color: '#4c1d95'
        }}>
          <h3>📌 Selected Notification</h3>
          <p>
            {notifications.find(n => n.id === selected)?.title}
          </p>
        </div>
      )}

      {/* Footer */}
      <div style={{
        textAlign: 'center',
        marginTop: 30,
        color: '#777'
      }}>
        <p>NotifyMe | Stay Updated, Stay Organized ✨</p>
      </div>

    </div>
  );
};