import React, { useState } from 'react';

type FormData = {
  name: string;
  usn: string;
  email: string;
  phone: string;
  branch: string;
  room: string;
  food: string;
  acRoom: boolean;
};

export const Mod07_StudentWorkspace: React.FC = () => {

  const initialForm: FormData = {
    name: '',
    usn: '',
    email: '',
    phone: '',
    branch: 'ISE',
    room: '2 Sharing',
    food: 'Vegetarian',
    acRoom: false
  };

  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [applications, setApplications] = useState<FormData[]>([]);

  // One shared handler for all inputs
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox'
        ? (e.target as HTMLInputElement).checked
        : value
    }));

    setSubmitted(false);
  };

  // Submit application
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setApplications(prev => [...prev, form]);
    setSubmitted(true);
  };

  // Reset form
  const resetForm = () => {
    setForm(initialForm);
    setSubmitted(false);
  };

  const inputStyle = {
    width: '95%',
    padding: 12,
    marginTop: 8,
    marginBottom: 18,
    border: '1px solid #cbd5e1',
    borderRadius: 8,
    fontSize: 14
  };

  return (
    <div style={{
      background: '#f1f5f9',
      minHeight: '100vh',
      padding: 25,
      fontFamily: 'Arial',
      color: '#1e293b'
    }}>

      {/* Header */}
      <div style={{
        background: '#172554',
        color: 'white',
        padding: 25,
        borderRadius: 18
      }}>
        <h1 style={{ color: '#60a5fa' }}>🏨 StayEase</h1>
        <p>Your Comfortable Campus Living Starts Here.</p>
      </div>

      {/* Application Form */}
      <div style={{
        background: 'white',
        maxWidth: 650,
        margin: '25px auto',
        padding: 25,
        borderRadius: 18,
        boxShadow: '0 4px 15px #0001'
      }}>

        <h2 style={{ color: '#1d4ed8' }}>
          📝 Hostel Application
        </h2>

        <form onSubmit={handleSubmit}>

          <label>Full Name</label>
          <input
            style={inputStyle}
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />

          <label>University Seat Number</label>
          <input
            style={inputStyle}
            type="text"
            name="usn"
            value={form.usn}
            onChange={handleChange}
            placeholder="Enter your USN"
            required
          />

          <label>Email Address</label>
          <input
            style={inputStyle}
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label>Phone Number</label>
          <input
            style={inputStyle}
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
            required
          />

          <label>Engineering Branch</label>
          <select
            style={inputStyle}
            name="branch"
            value={form.branch}
            onChange={handleChange}
          >
            <option value="ISE">Information Science</option>
            <option value="CSE">Computer Science</option>
            <option value="ECE">Electronics</option>
            <option value="AIML">AI & Machine Learning</option>
          </select>

          <label>Room Preference</label>
          <select
            style={inputStyle}
            name="room"
            value={form.room}
            onChange={handleChange}
          >
            <option value="Single Sharing">Single Sharing</option>
            <option value="2 Sharing">2 Sharing</option>
            <option value="3 Sharing">3 Sharing</option>
          </select>

          <label>Food Preference</label>
          <select
            style={inputStyle}
            name="food"
            value={form.food}
            onChange={handleChange}
          >
            <option value="Vegetarian">Vegetarian</option>
            <option value="Non-Vegetarian">Non-Vegetarian</option>
          </select>

          {/* Checkbox */}
          <div style={{
            background: '#eff6ff',
            padding: 15,
            borderRadius: 10,
            marginBottom: 20
          }}>
            <input
              type="checkbox"
              name="acRoom"
              checked={form.acRoom}
              onChange={handleChange}
            />

            <label style={{ marginLeft: 10 }}>
              ❄️ I prefer an AC room
            </label>
          </div>

          {/* Buttons */}
          <div style={{
            display: 'flex',
            gap: 12
          }}>
            <button
              type="submit"
              style={{
                background: '#2563eb',
                color: 'white',
                padding: 13,
                border: 'none',
                borderRadius: 9,
                cursor: 'pointer',
                flex: 1
              }}
            >
              Submit Application
            </button>

            <button
              type="button"
              onClick={resetForm}
              style={{
                background: '#e2e8f0',
                color: '#1e293b',
                padding: 13,
                border: 'none',
                borderRadius: 9,
                cursor: 'pointer'
              }}
            >
              Reset
            </button>
          </div>

        </form>
      </div>

      {/* Live State */}
      <div style={{
        background: '#0f172a',
        color: '#4ade80',
        maxWidth: 650,
        margin: 'auto',
        padding: 22,
        borderRadius: 15
      }}>
        <h2>⚡ Live React Form State</h2>

        <pre style={{
          whiteSpace: 'pre-wrap',
          overflowWrap: 'anywhere',
          fontSize: 14
        }}>
          {JSON.stringify(form, null, 2)}
        </pre>
      </div>

      {/* Success Message */}
      {submitted && (
        <div style={{
          background: '#dcfce7',
          color: '#166534',
          maxWidth: 650,
          margin: '20px auto',
          padding: 20,
          borderRadius: 12
        }}>
          <h2>✅ Application Submitted!</h2>
          <p>Your hostel application has been recorded successfully.</p>
        </div>
      )}

      {/* Applications */}
      <div style={{
        background: 'white',
        maxWidth: 650,
        margin: '20px auto',
        padding: 22,
        borderRadius: 15
      }}>
        <h2>📋 Submitted Applications ({applications.length})</h2>

        {applications.length === 0 ? (
          <p>No applications submitted yet.</p>
        ) : (
          applications.map((app, index) => (
            <div
              key={index}
              style={{
                background: '#eff6ff',
                padding: 15,
                marginBottom: 12,
                borderRadius: 10
              }}
            >
              <h3>{app.name}</h3>
              <p>{app.usn} | {app.branch}</p>
              <p>{app.room} | {app.food}</p>
              <p>{app.acRoom ? '❄️ AC Room' : 'Non-AC Room'}</p>
            </div>
          ))
        )}
      </div>

      <p style={{
        textAlign: 'center',
        color: '#64748b',
        marginTop: 30
      }}>
        STAYEASE © 2026 | Your Home Away From Home 🏡
      </p>

    </div>
  );
};