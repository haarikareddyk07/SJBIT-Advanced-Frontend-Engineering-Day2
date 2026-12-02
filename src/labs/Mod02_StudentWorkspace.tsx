import React, { useState } from 'react';

const CustomButton = ({
  children,
  onPress,
  color = '#2563eb',
  disabled = false
}: any) => (
  <button
    onClick={onPress}
    disabled={disabled}
    style={{
      background: color,
      color: 'white',
      padding: '12px 18px',
      border: 'none',
      borderRadius: 8,
      margin: 6,
      cursor: 'pointer'
    }}
  >
    {children}
  </button>
);

const PlanBox = ({ children }: any) => (
  <div style={{
    background: 'white',
    padding: 20,
    margin: 15,
    borderRadius: 15,
    boxShadow: '0 3px 10px #0002'
  }}>
    {children}
  </div>
);

export const Mod02_StudentWorkspace: React.FC = () => {
  const [total, setTotal] = useState(0);
  const [coupon, setCoupon] = useState(false);

  const addPlan = (price: number) => setTotal(total + price);

  const reset = () => {
    setTotal(0);
    setCoupon(false);
  };

  return (
    <div style={{
      background: '#e0f2fe',
      minHeight: '100vh',
      padding: 25,
      textAlign: 'center',
      fontFamily: 'Arial'
    }}>

      <h1 style={{ color: '#075985' }}>📱 QuickRecharge</h1>
      <p>Choose your perfect mobile recharge plan!</p>

      <PlanBox>
        <h2>📶 Select Your Plan</h2>

        <CustomButton color="#16a34a" onPress={() => addPlan(199)}>
          ₹199 – 1GB/Day
        </CustomButton>

        <CustomButton color="#7c3aed" onPress={() => addPlan(299)}>
          ₹299 – 1.5GB/Day
        </CustomButton>

        <CustomButton color="#ea580c" onPress={() => addPlan(399)}>
          ₹399 – 2GB/Day
        </CustomButton>
      </PlanBox>

      <PlanBox>
        <h2>✨ Extra Services</h2>

        <CustomButton onPress={() => addPlan(49)}>
          + Extra Data ₹49
        </CustomButton>

        <CustomButton onPress={() => addPlan(29)}>
          + Caller Tune ₹29
        </CustomButton>
      </PlanBox>

      <PlanBox>
        <h2>💳 Recharge Summary</h2>

        <h1 style={{ color: '#075985' }}>Total: ₹{total}</h1>

        <h3 style={{ color: 'green' }}>
          {coupon ? 'Coupon Applied: -₹50' : 'Get ₹50 OFF!'}
        </h3>

        <CustomButton
          color="green"
          onPress={() => setCoupon(true)}
          disabled={coupon || total === 0}
        >
          {coupon ? '✓ Coupon Applied' : 'Apply ₹50 Coupon'}
        </CustomButton>

        <h2>Final Amount: ₹{Math.max(0, total - (coupon ? 50 : 0))}</h2>

        <CustomButton color="#dc2626" onPress={reset}>
          Reset Recharge
        </CustomButton>
      </PlanBox>

    </div>
  );
};