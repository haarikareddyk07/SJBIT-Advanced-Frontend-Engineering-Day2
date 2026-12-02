import React, { useState } from 'react';

type Student = {
  id: number;
  name: string;
  usn: string;
  present: boolean;
};

const initialStudents: Student[] = [
  { id: 101, name: 'Abhiram', usn: '1JB23IS001', present: true },
  { id: 102, name: 'Rahul', usn: '1JB23IS002', present: false },
  { id: 103, name: 'Ananya', usn: '1JB23IS003', present: true },
  { id: 104, name: 'Kiran', usn: '1JB23IS004', present: false },
  { id: 105, name: 'Sneha', usn: '1JB23IS005', present: true }
];

export const Mod05_StudentWorkspace: React.FC = () => {

  const [students, setStudents] = useState(initialStudents);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('ALL');

  const filteredStudents = students.filter(student => {
    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.usn.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === 'ALL' ||
      (filter === 'PRESENT' && student.present) ||
      (filter === 'ABSENT' && !student.present);

    return matchesSearch && matchesFilter;
  });

  const toggleAttendance = (id: number) => {
    setStudents(prev =>
      prev.map(student =>
        student.id === id
          ? { ...student, present: !student.present }
          : student
      )
    );
  };

  const removeStudent = (id: number) => {
    setStudents(prev =>
      prev.filter(student => student.id !== id)
    );
  };

  const reset = () => {
    setStudents(initialStudents);
    setSearch('');
    setFilter('ALL');
  };

  const presentCount = students.filter(s => s.present).length;

  return (
    <div style={{
      background: '#eef2ff',
      minHeight: '100vh',
      padding: 25,
      fontFamily: 'Arial'
    }}>

      {/* Header */}
      <div style={{
        background: '#312e81',
        color: 'white',
        padding: 25,
        borderRadius: 18
      }}>
        <h1>🎓 Campus Attendance</h1>
        <p>Student Attendance Management System</p>
      </div>

      {/* Statistics */}
      <div style={{
        display: 'flex',
        gap: 15,
        marginTop: 20,
        flexWrap: 'wrap'
      }}>
        <div style={{
          background: 'white',
          padding: 20,
          flex: 1,
          borderRadius: 12
        }}>
          <h2>{students.length}</h2>
          <p>Total Students</p>
        </div>

        <div style={{
          background: 'white',
          padding: 20,
          flex: 1,
          borderRadius: 12
        }}>
          <h2 style={{ color: 'green' }}>{presentCount}</h2>
          <p>Present</p>
        </div>

        <div style={{
          background: 'white',
          padding: 20,
          flex: 1,
          borderRadius: 12
        }}>
          <h2 style={{ color: 'red' }}>
            {students.length - presentCount}
          </h2>
          <p>Absent</p>
        </div>
      </div>

      {/* Search */}
      <div style={{
        background: 'white',
        padding: 20,
        marginTop: 20,
        borderRadius: 15
      }}>
        <h2>🔍 Find Students</h2>

        <input
          type="text"
          placeholder="Search by name or USN..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            width: '95%',
            padding: 13,
            border: '1px solid #c7d2fe',
            borderRadius: 8,
            fontSize: 15
          }}
        />

        {/* Filter Tabs */}
        <div style={{
          display: 'flex',
          gap: 10,
          marginTop: 20,
          flexWrap: 'wrap'
        }}>
          {['ALL', 'PRESENT', 'ABSENT'].map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              style={{
                background: filter === tab ? '#4338ca' : '#e0e7ff',
                color: filter === tab ? 'white' : '#312e81',
                padding: 11,
                border: 'none',
                borderRadius: 8,
                cursor: 'pointer'
              }}
            >
              {tab}
            </button>
          ))}

          <button
            onClick={reset}
            style={{
              background: '#fee2e2',
              color: '#b91c1c',
              padding: 11,
              border: 'none',
              borderRadius: 8,
              cursor: 'pointer'
            }}
          >
            🔄 Reset
          </button>
        </div>
      </div>

      {/* Student List */}
      <h2 style={{ color: '#312e81', marginTop: 25 }}>
        Student Roster
      </h2>

      {filteredStudents.length === 0 ? (

        <div style={{
          background: 'white',
          padding: 35,
          borderRadius: 15,
          textAlign: 'center'
        }}>
          <h1>🔎</h1>
          <h2>No Students Found!</h2>
          <p>Try another name or change the filter.</p>
        </div>

      ) : (

        filteredStudents.map(student => (
          <div
            key={student.id}
            style={{
              background: 'white',
              padding: 18,
              marginBottom: 12,
              borderRadius: 13,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 10,
              borderLeft: student.present
                ? '5px solid #16a34a'
                : '5px solid #dc2626'
            }}
          >
            <div>
              <h3 style={{ margin: 0 }}>
                👤 {student.name}
              </h3>

              <p style={{ color: '#777' }}>
                {student.usn}
              </p>

              {student.present && (
                <span style={{ color: 'green' }}>
                  ● Present
                </span>
              )}

              {!student.present && (
                <span style={{ color: 'red' }}>
                  ● Absent
                </span>
              )}
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <button
                onClick={() => toggleAttendance(student.id)}
                style={{
                  background: '#4338ca',
                  color: 'white',
                  padding: 10,
                  border: 'none',
                  borderRadius: 8,
                  cursor: 'pointer'
                }}
              >
                Change Status
              </button>

              <button
                onClick={() => removeStudent(student.id)}
                style={{
                  background: '#fee2e2',
                  color: '#dc2626',
                  padding: 10,
                  border: 'none',
                  borderRadius: 8,
                  cursor: 'pointer'
                }}
              >
                Remove
              </button>
            </div>

          </div>
        ))
      )}

      <p style={{
        textAlign: 'center',
        color: '#6366f1',
        marginTop: 25
      }}>
        Campus Attendance System | 2026
      </p>

    </div>
  );
};