import React, { useState } from 'react';

interface FormValues {
  name: string;
  upiId: string;
  amount: string;
  purpose: string;
}

interface FormErrors {
  name?: string;
  upiId?: string;
  amount?: string;
}

const initialValues: FormValues = {
  name: '',
  upiId: '',
  amount: '',
  purpose: 'Food',
};

// PURE VALIDATION FUNCTION
const validateForm = (values: FormValues): FormErrors => {
  const errors: FormErrors = {};

  if (values.name.trim().length < 3) {
    errors.name = 'Enter a name with at least 3 characters.';
  }

  const upiPattern = /^[\w.-]+@[a-zA-Z][a-zA-Z0-9.-]*$/;

  if (!values.upiId.trim()) {
    errors.upiId = 'UPI ID is required.';
  } else if (!upiPattern.test(values.upiId.trim())) {
    errors.upiId = 'Enter a valid UPI ID (example@bank).';
  }

  if (!values.amount.trim() || Number(values.amount) <= 0) {
    errors.amount = 'Amount must be greater than ₹0.';
  }

  return errors;
};

export const Mod08_StudentWorkspace: React.FC = () => {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [receipt, setReceipt] = useState(false);

  // HANDLE INPUT CHANGES
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    const updatedValues = { ...values, [name]: value };

    setValues(updatedValues);
    setErrors(validateForm(updatedValues));
    setReceipt(false);
  };

  // TRACK TOUCHED FIELDS
  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setTouched(prev => ({
      ...prev,
      [e.target.name]: true
    }));
  };

  // SUBMIT FORM
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateForm(values);

    setErrors(validationErrors);

    setTouched({
      name: true,
      upiId: true,
      amount: true
    });

    if (Object.keys(validationErrors).length === 0) {
      setReceipt(true);
    }
  };

  // RESET FORM
  const handleReset = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setReceipt(false);
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '13px',
    marginTop: 8,
    border: '1px solid #d1d5db',
    borderRadius: 10,
    fontSize: 15,
    boxSizing: 'border-box',
    outline: 'none'
  };

  const showError = (field: keyof FormErrors) =>
    touched[field] && errors[field];

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f1f5f9',
      padding: 25,
      fontFamily: 'Arial'
    }}>

      {/* HEADER */}
      <div style={{
        background: '#172554',
        color: 'white',
        padding: 25,
        borderRadius: 18,
        textAlign: 'center'
      }}>
        <h1>💸 CampusPay</h1>
        <p>Fast. Secure. Simple UPI Payments.</p>
        <span style={{ color: '#93c5fd' }}>
          YOUR DIGITAL PAYMENT DESK
        </span>
      </div>

      {/* MAIN SECTION */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 25,
        marginTop: 30
      }}>

        {/* PAYMENT FORM */}
        <div style={{
          background: 'white',
          padding: 25,
          borderRadius: 18,
          width: 370,
          maxWidth: '100%',
          boxSizing: 'border-box',
          boxShadow: '0 5px 20px #0001'
        }}>

          <h2 style={{ color: '#172554' }}>
            📲 Send Money
          </h2>

          <p style={{ color: '#64748b' }}>
            Enter the receiver details below.
          </p>

          <form onSubmit={handleSubmit} noValidate>

            {/* NAME */}
            <label><b>Receiver Name</b></label>

            <input
              style={inputStyle}
              name="name"
              placeholder="Enter full name"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
            />

            {showError('name') && (
              <p style={{ color: '#dc2626', fontSize: 13 }}>
                ⚠ {errors.name}
              </p>
            )}

            {/* UPI ID */}
            <label><b>UPI ID</b></label>

            <input
              style={inputStyle}
              name="upiId"
              placeholder="example@bank"
              value={values.upiId}
              onChange={handleChange}
              onBlur={handleBlur}
            />

            {showError('upiId') && (
              <p style={{ color: '#dc2626', fontSize: 13 }}>
                ⚠ {errors.upiId}
              </p>
            )}

            {/* AMOUNT */}
            <label><b>Transfer Amount (₹)</b></label>

            <input
              style={inputStyle}
              type="number"
              name="amount"
              placeholder="Enter amount"
              value={values.amount}
              onChange={handleChange}
              onBlur={handleBlur}
            />

            {showError('amount') && (
              <p style={{ color: '#dc2626', fontSize: 13 }}>
                ⚠ {errors.amount}
              </p>
            )}

            {/* PURPOSE */}
            <label><b>Payment Purpose</b></label>

            <select
              style={inputStyle}
              name="purpose"
              value={values.purpose}
              onChange={handleChange}
            >
              <option>Food</option>
              <option>College Fees</option>
              <option>Shopping</option>
              <option>Travel</option>
              <option>Other</option>
            </select>

            <button
              type="submit"
              style={{
                width: '100%',
                padding: 14,
                marginTop: 22,
                background: '#2563eb',
                color: 'white',
                border: 'none',
                borderRadius: 10,
                fontSize: 16,
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              🔒 Validate & Transfer
            </button>

            <button
              type="button"
              onClick={handleReset}
              style={{
                width: '100%',
                padding: 12,
                marginTop: 10,
                background: '#e2e8f0',
                color: '#334155',
                border: 'none',
                borderRadius: 10,
                cursor: 'pointer'
              }}
            >
              Reset Form
            </button>

          </form>
        </div>

        {/* LIVE PREVIEW */}
        <div style={{
          background: '#172554',
          color: 'white',
          padding: 25,
          borderRadius: 18,
          width: 300,
          maxWidth: '100%',
          alignSelf: 'flex-start'
        }}>

          <h2>🧾 Payment Preview</h2>

          <p style={{ color: '#93c5fd' }}>RECEIVER</p>
          <h3>{values.name.trim() || 'Not entered yet'}</h3>

          <p style={{ color: '#93c5fd' }}>UPI ADDRESS</p>
          <h3>{values.upiId || 'Not entered yet'}</h3>

          <p style={{ color: '#93c5fd' }}>PAYMENT PURPOSE</p>
          <h3>{values.purpose}</h3>

          <hr style={{ borderColor: '#475569' }} />

          <p style={{ color: '#93c5fd' }}>TRANSFER AMOUNT</p>

          <h1 style={{ fontSize: 38 }}>
            ₹{values.amount || '0'}
          </h1>

          <p style={{
            background: '#1e3a8a',
            padding: 12,
            borderRadius: 10,
            textAlign: 'center'
          }}>
            🔐 Secure Payment Preview
          </p>

        </div>
      </div>

      {/* SUCCESS RECEIPT */}
      {receipt && (
        <div style={{
          background: '#dcfce7',
          color: '#166534',
          maxWidth: 650,
          margin: '30px auto',
          padding: 25,
          borderRadius: 18,
          textAlign: 'center',
          border: '2px solid #86efac'
        }}>
          <h1>🎉 Validation Successful!</h1>

          <h2>Payment Details Verified</h2>

          <p>Receiver: {values.name}</p>
          <p>UPI ID: {values.upiId}</p>
          <p>Purpose: {values.purpose}</p>

          <h1>₹{Number(values.amount).toFixed(2)}</h1>

          <p>All form details passed validation.</p>
          <b>Demo only — no actual money was transferred.</b>
        </div>
      )}

    </div>
  );
};