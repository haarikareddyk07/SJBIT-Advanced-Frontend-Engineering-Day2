import React, { useEffect, useState } from 'react';

// 1. EXPENSE TYPE
interface Expense {
  id: number;
  title: string;
  amount: number;
  category: string;
  priority: string;
  date: string;
}

// 2. INITIAL DATA
const demoExpenses: Expense[] = [
  {
    id: 1,
    title: 'College Canteen',
    amount: 120,
    category: 'Food',
    priority: 'LOW',
    date: new Date().toISOString().slice(0, 10)
  },
  {
    id: 2,
    title: 'Bus Travel',
    amount: 80,
    category: 'Travel',
    priority: 'MEDIUM',
    date: new Date().toISOString().slice(0, 10)
  },
  {
    id: 3,
    title: 'Online Course',
    amount: 499,
    category: 'Education',
    priority: 'HIGH',
    date: new Date().toISOString().slice(0, 10)
  }
];

const STORAGE_KEY = 'spendwise_expenses';

// 3. PURE VALIDATION FUNCTION
interface FormValues {
  title: string;
  amount: string;
  category: string;
  priority: string;
}

const initialForm: FormValues = {
  title: '',
  amount: '',
  category: 'Food',
  priority: 'MEDIUM'
};

const validateForm = (values: FormValues) => {
  const errors: Record<string, string> = {};

  if (values.title.trim().length < 3) {
    errors.title = 'Enter at least 3 characters.';
  }

  if (
    !values.amount.trim() ||
    !Number.isFinite(Number(values.amount)) ||
    Number(values.amount) <= 0
  ) {
    errors.amount = 'Amount must be greater than zero.';
  }

  return errors;
};

// 4. EXPENSE CARD COMPONENT
interface CardProps {
  expense: Expense;
  onDelete: (id: number) => void;
}

const ExpenseCard: React.FC<CardProps> = ({
  expense,
  onDelete
}) => {
  const [expanded, setExpanded] = useState(false);

  const priorityColor =
    expense.priority === 'HIGH' ? '#dc2626' :
    expense.priority === 'MEDIUM' ? '#d97706' :
    '#16a34a';

  return (
    <div
      onClick={() => setExpanded(!expanded)}
      style={{
        background: 'white',
        padding: 17,
        marginBottom: 12,
        borderRadius: 13,
        borderLeft: `5px solid ${priorityColor}`,
        cursor: 'pointer',
        boxShadow: '0 3px 10px #0001'
      }}
    >
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 10
      }}>
        <div>
          <h3 style={{ margin: 4 }}>
            {expense.title}
          </h3>

          <small style={{ color: '#64748b' }}>
            {expense.category} · {expense.date}
          </small>
        </div>

        <div style={{ textAlign: 'right' }}>
          <h3 style={{ color: '#0f766e', margin: 4 }}>
            ₹{expense.amount.toLocaleString('en-IN')}
          </h3>

          <small style={{
            color: priorityColor,
            fontWeight: 'bold'
          }}>
            {expense.priority}
          </small>
        </div>
      </div>

      {expanded && (
        <p style={{
          background: '#f1f5f9',
          padding: 10,
          borderRadius: 8
        }}>
          Expense Category: {expense.category}
          <br />
          Spending Priority: {expense.priority}
        </p>
      )}

      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete(expense.id);
        }}
        style={{
          background: '#fee2e2',
          color: '#dc2626',
          border: 'none',
          padding: '8px 13px',
          borderRadius: 7,
          marginTop: 10,
          cursor: 'pointer'
        }}
      >
        🗑️ Delete
      </button>
    </div>
  );
};

// 5. MAIN PARENT COMPONENT
export const Mod10_StudentWorkspace: React.FC = () => {

  // LAZY STATE: LOAD FROM LOCAL STORAGE
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved !== null) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      console.error('Could not load saved expenses.');
    }

    return demoExpenses;
  });

  const [form, setForm] = useState<FormValues>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [filter, setFilter] = useState('ALL');

  // 6. AUTO-SAVE USING USE EFFECT
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  }, [expenses]);

  // 7. SHARED FORM CHANGE HANDLER
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    const updated = {
      ...form,
      [name]: value
    };

    setForm(updated);
    setErrors(validateForm(updated));
  };

  // 8. TRACK TOUCHED FIELDS
  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement>
  ) => {
    setTouched(prev => ({
      ...prev,
      [e.target.name]: true
    }));
  };

  // 9. ADD EXPENSE
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateForm(form);

    setErrors(validationErrors);
    setTouched({
      title: true,
      amount: true
    });

    if (Object.keys(validationErrors).length === 0) {
      const newExpense: Expense = {
        id: Date.now(),
        title: form.title.trim(),
        amount: Number(form.amount),
        category: form.category,
        priority: form.priority,
        date: new Date().toISOString().slice(0, 10)
      };

      setExpenses(prev => [newExpense, ...prev]);
      setForm(initialForm);
      setErrors({});
      setTouched({});
    }
  };

  // 10. DELETE EXPENSE
  const deleteExpense = (id: number) => {
    setExpenses(prev =>
      prev.filter(item => item.id !== id)
    );
  };

  // 11. FILTER EXPENSES
  const today = new Date().toISOString().slice(0, 10);

  const filteredExpenses = expenses.filter(item => {
    if (filter === 'TODAY') {
      return item.date === today;
    }

    if (filter === 'HIGH') {
      return item.priority === 'HIGH';
    }

    return true;
  });

  // 12. LIVE STATISTICS
  const total = expenses.reduce(
    (sum, item) => sum + item.amount, 0
  );

  const highPriority = expenses.filter(
    item => item.priority === 'HIGH'
  ).length;

  const average = expenses.length
    ? total / expenses.length
    : 0;

  // 13. RESET DEMO DATA
  const resetData = () => {
    setExpenses(demoExpenses);
    setFilter('ALL');
    setForm(initialForm);
    setErrors({});
    setTouched({});
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: 12,
    marginTop: 7,
    marginBottom: 12,
    border: '1px solid #cbd5e1',
    borderRadius: 9,
    boxSizing: 'border-box',
    fontSize: 15
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f0fdfa',
      padding: 24,
      fontFamily: 'Arial'
    }}>

      {/* HEADER */}
      <div style={{
        background: '#134e4a',
        color: 'white',
        padding: 25,
        borderRadius: 18,
        textAlign: 'center'
      }}>
        <h1>💰 SPENDWISE</h1>
        <h3>Smart Personal Expense Tracker</h3>
        <p>Track Spending · Control Budget · Save Money</p>

        <span style={{
          background: '#065f46',
          padding: '7px 14px',
          borderRadius: 20,
          fontSize: 13
        }}>
          💾 AUTO-SAVED TO LOCAL STORAGE
        </span>
      </div>

      {/* STATISTICS */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 15,
        marginTop: 25
      }}>

        {[
          {
            label: 'Total Spending',
            value: `₹${total.toLocaleString('en-IN')}`,
            emoji: '💸'
          },
          {
            label: 'Total Expenses',
            value: expenses.length,
            emoji: '🧾'
          },
          {
            label: 'High Priority',
            value: highPriority,
            emoji: '🔴'
          },
          {
            label: 'Average Expense',
            value: `₹${Math.round(average)}`,
            emoji: '📊'
          }
        ].map((stat, index) => (
          <div key={index} style={{
            background: 'white',
            padding: 18,
            borderRadius: 13,
            flex: '1 1 150px',
            boxShadow: '0 3px 10px #0001'
          }}>
            <h2>{stat.emoji}</h2>
            <h2 style={{ color: '#0f766e' }}>
              {stat.value}
            </h2>
            <p style={{ color: '#64748b' }}>
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* MAIN CONTENT */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 22,
        marginTop: 25,
        alignItems: 'flex-start'
      }}>

        {/* ADD EXPENSE FORM */}
        <div style={{
          background: 'white',
          padding: 22,
          borderRadius: 16,
          flex: '1 1 280px',
          boxShadow: '0 3px 12px #0001'
        }}>
          <h2>➕ Add Expense</h2>

          <form onSubmit={handleSubmit} noValidate>

            <label><b>Expense Name</b></label>

            <input
              style={inputStyle}
              name="title"
              placeholder="Example: Grocery Shopping"
              value={form.title}
              onChange={handleChange}
              onBlur={handleBlur}
            />

            {touched.title && errors.title && (
              <p style={{ color: 'red', fontSize: 13 }}>
                ⚠ {errors.title}
              </p>
            )}

            <label><b>Amount (₹)</b></label>

            <input
              style={inputStyle}
              type="number"
              name="amount"
              placeholder="Enter amount"
              value={form.amount}
              onChange={handleChange}
              onBlur={handleBlur}
            />

            {touched.amount && errors.amount && (
              <p style={{ color: 'red', fontSize: 13 }}>
                ⚠ {errors.amount}
              </p>
            )}

            <label><b>Category</b></label>

            <select
              style={inputStyle}
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option>Food</option>
              <option>Travel</option>
              <option>Shopping</option>
              <option>Education</option>
              <option>Entertainment</option>
              <option>Others</option>
            </select>

            <label><b>Priority</b></label>

            <select
              style={inputStyle}
              name="priority"
              value={form.priority}
              onChange={handleChange}
            >
              <option>LOW</option>
              <option>MEDIUM</option>
              <option>HIGH</option>
            </select>

            <button
              type="submit"
              style={{
                width: '100%',
                background: '#0f766e',
                color: 'white',
                padding: 13,
                border: 'none',
                borderRadius: 9,
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              + Save Expense
            </button>

          </form>
        </div>

        {/* EXPENSE LIST */}
        <div style={{
          background: '#e0f2f1',
          padding: 22,
          borderRadius: 16,
          flex: '2 1 350px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10
          }}>
            <h2>📋 Expense History</h2>

            <button
              onClick={resetData}
              style={{
                background: '#dc2626',
                color: 'white',
                border: 'none',
                padding: 10,
                borderRadius: 8,
                cursor: 'pointer'
              }}
            >
              🔄 Reset Demo
            </button>
          </div>

          {/* FILTER TABS */}
          <div style={{
            display: 'flex',
            gap: 8,
            flexWrap: 'wrap',
            margin: '15px 0'
          }}>
            {['ALL', 'TODAY', 'HIGH'].map(tab => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                style={{
                  padding: '10px 15px',
                  border: 'none',
                  borderRadius: 8,
                  background: filter === tab ? '#134e4a' : 'white',
                  color: filter === tab ? 'white' : '#134e4a',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* EXPENSE CARDS */}
          {filteredExpenses.length === 0 ? (
            <div style={{
              background: 'white',
              padding: 30,
              textAlign: 'center',
              borderRadius: 12
            }}>
              <h2>📭 No Expenses Found</h2>
              <p>Try another filter or add a new expense.</p>
            </div>
          ) : (
            filteredExpenses.map(item => (
              <ExpenseCard
                key={item.id}
                expense={item}
                onDelete={deleteExpense}
              />
            ))
          )}

        </div>
      </div>

      <p style={{
        textAlign: 'center',
        color: '#0f766e',
        marginTop: 25,
        fontWeight: 'bold'
      }}>
        ✨ Spend Smart. Live Better.
      </p>

    </div>
  );
};