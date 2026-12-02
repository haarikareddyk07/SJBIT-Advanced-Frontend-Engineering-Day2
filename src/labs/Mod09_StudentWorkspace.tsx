import React, { useState } from 'react';

interface ComponentItem {
  id: number;
  name: string;
  category: string;
  emoji: string;
  price: number;
  score: number;
}

const components: ComponentItem[] = [
  { id: 1, name: 'Intel i5 Processor', category: 'Processor', emoji: '🧠', price: 18000, score: 75 },
  { id: 2, name: 'AMD Ryzen 7', category: 'Processor', emoji: '⚡', price: 25000, score: 90 },
  { id: 3, name: 'RTX 4060', category: 'Graphics Card', emoji: '🎮', price: 30000, score: 85 },
  { id: 4, name: 'RTX 4070', category: 'Graphics Card', emoji: '🚀', price: 50000, score: 98 },
  { id: 5, name: '16GB DDR5 RAM', category: 'Memory', emoji: '💾', price: 5000, score: 70 },
  { id: 6, name: '32GB DDR5 RAM', category: 'Memory', emoji: '🔥', price: 9000, score: 90 },
  { id: 7, name: '1TB SSD', category: 'Storage', emoji: '💿', price: 6000, score: 75 },
  { id: 8, name: '2TB SSD', category: 'Storage', emoji: '📀', price: 11000, score: 95 }
];

// SIBLING A: COMPONENT STORE
interface StoreProps {
  selected: ComponentItem[];
  onSelect: (item: ComponentItem) => void;
}

const ComponentStore: React.FC<StoreProps> = ({
  selected,
  onSelect
}) => {
  return (
    <div style={{
      background: 'white',
      padding: 22,
      borderRadius: 16,
      flex: 1,
      minWidth: 280
    }}>
      <h2>🛒 Component Store</h2>
      <p style={{ color: '#64748b' }}>
        Choose one component from each category.
      </p>

      {components.map(item => {
        const active = selected.some(x => x.id === item.id);

        return (
          <div key={item.id} style={{
            background: active ? '#dcfce7' : '#f1f5f9',
            padding: 13,
            marginBottom: 12,
            borderRadius: 12,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 8
          }}>
            <div>
              <b>{item.emoji} {item.name}</b>
              <p style={{ margin: '5px 0', fontSize: 13 }}>
                {item.category}
              </p>
              <b style={{ color: '#2563eb' }}>
                ₹{item.price.toLocaleString('en-IN')}
              </b>
            </div>

            <button
              onClick={() => onSelect(item)}
              style={{
                background: active ? '#dc2626' : '#2563eb',
                color: 'white',
                border: 'none',
                padding: 10,
                borderRadius: 8,
                cursor: 'pointer'
              }}
            >
              {active ? 'Remove' : '+ Add'}
            </button>
          </div>
        );
      })}
    </div>
  );
};

// SIBLING B: BUILD SUMMARY
interface SummaryProps {
  selected: ComponentItem[];
  onRemove: (id: number) => void;
  onClear: () => void;
}

const BuildSummary: React.FC<SummaryProps> = ({
  selected,
  onRemove,
  onClear
}) => {
  const totalPrice = selected.reduce(
    (sum, item) => sum + item.price, 0
  );

  const performance = selected.length
    ? Math.round(
        selected.reduce((sum, item) => sum + item.score, 0) /
        selected.length
      )
    : 0;

  return (
    <div style={{
      background: '#111827',
      color: 'white',
      padding: 22,
      borderRadius: 16,
      flex: 1,
      minWidth: 280
    }}>
      <h2>🖥️ Your Gaming Build</h2>

      <div style={{
        display: 'flex',
        gap: 10,
        margin: '20px 0'
      }}>
        <div style={{
          background: '#1e3a8a',
          padding: 15,
          borderRadius: 10,
          flex: 1,
          textAlign: 'center'
        }}>
          <h2>{selected.length}/4</h2>
          <small>Components</small>
        </div>

        <div style={{
          background: '#065f46',
          padding: 15,
          borderRadius: 10,
          flex: 1,
          textAlign: 'center'
        }}>
          <h2>{performance}%</h2>
          <small>Build Score</small>
        </div>
      </div>

      <h3>📋 Selected Parts</h3>

      {selected.length === 0 ? (
        <p style={{
          background: '#374151',
          padding: 20,
          borderRadius: 10
        }}>
          Your gaming build is empty!
        </p>
      ) : (
        selected.map(item => (
          <div key={item.id} style={{
            background: '#374151',
            padding: 12,
            borderRadius: 10,
            marginBottom: 10,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 8
          }}>
            <span>{item.emoji} {item.name}</span>

            <button
              onClick={() => onRemove(item.id)}
              style={{
                background: '#dc2626',
                color: 'white',
                border: 'none',
                padding: 7,
                borderRadius: 6,
                cursor: 'pointer'
              }}
            >
              ✕
            </button>
          </div>
        ))
      )}

      <hr style={{ borderColor: '#64748b', margin: '20px 0' }} />

      <p style={{ color: '#93c5fd' }}>TOTAL BUILD COST</p>

      <h1 style={{ fontSize: 32 }}>
        ₹{totalPrice.toLocaleString('en-IN')}
      </h1>

      <p style={{ color: '#86efac' }}>
        {selected.length === 4
          ? '🎉 Your build is complete!'
          : `Add ${4 - selected.length} more component(s).`}
      </p>

      <button
        onClick={onClear}
        disabled={selected.length === 0}
        style={{
          width: '100%',
          padding: 13,
          background: '#dc2626',
          color: 'white',
          border: 'none',
          borderRadius: 9,
          cursor: 'pointer'
        }}
      >
        🗑️ Reset Build
      </button>
    </div>
  );
};

// PARENT: SINGLE SOURCE OF TRUTH
export const Mod09_StudentWorkspace: React.FC = () => {
  const [selected, setSelected] = useState<ComponentItem[]>([]);

  const selectComponent = (item: ComponentItem) => {
    setSelected(prev => {
      const existing = prev.find(
        x => x.category === item.category
      );

      if (existing?.id === item.id) {
        return prev.filter(x => x.id !== item.id);
      }

      if (existing) {
        return prev.map(x =>
          x.category === item.category ? item : x
        );
      }

      return [...prev, item];
    });
  };

  const removeComponent = (id: number) => {
    setSelected(prev => prev.filter(x => x.id !== id));
  };

  const clearBuild = () => {
    setSelected([]);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#dbeafe',
      padding: 25,
      fontFamily: 'Arial'
    }}>

      <div style={{
        background: '#020617',
        color: 'white',
        padding: 25,
        borderRadius: 18,
        textAlign: 'center'
      }}>
        <h1>🎮 GAMEVAULT</h1>
        <h3>Build Your Dream Gaming Machine</h3>
        <p>Choose Parts · Track Prices · Create Your Setup</p>
      </div>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 22,
        marginTop: 28,
        alignItems: 'flex-start'
      }}>
        <ComponentStore
          selected={selected}
          onSelect={selectComponent}
        />

        <BuildSummary
          selected={selected}
          onRemove={removeComponent}
          onClear={clearBuild}
        />
      </div>

      <p style={{
        textAlign: 'center',
        color: '#1e3a8a',
        marginTop: 25,
        fontWeight: 'bold'
      }}>
        ⚡ One Parent State. Two Synchronized Siblings.
      </p>

    </div>
  );
};