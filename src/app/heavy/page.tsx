"use client";

import { useState, useEffect } from "react";
import * as React from "react";
import * as ReactDOM from "react-dom";
import * as lucideIcons from "lucide-react";

// 大量の不要なデータを含む巨大なオブジェクト
const MASSIVE_DATA = Array.from({ length: 10000 }, (_, i) => ({
  id: i,
  name: `Item ${i}`,
  description: `This is a very long description for item ${i}. It contains a lot of unnecessary text that will bloat the bundle size significantly. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`,
  metadata: {
    tags: Array.from({ length: 50 }, (_, j) => `tag-${i}-${j}`),
    properties: Object.fromEntries(
      Array.from({ length: 20 }, (_, k) => [`prop-${k}`, `value-${i}-${k}`])
    ),
    nestedData: {
      level1: {
        level2: {
          level3: {
            data: Array.from({ length: 100 }, (_, l) => l * i),
          },
        },
      },
    },
  },
}));

// 重い計算を行う関数
const heavyCalculation = (n: number) => {
  let result = 0;
  for (let i = 0; i < n * 100000; i++) {
    result += Math.sqrt(i) * Math.sin(i) * Math.cos(i);
  }
  return result;
};

// 重いレンダリングを行うコンポーネント
const HeavyRenderer = ({ data }: { data: any[] }) => {
  const [calculations, setCalculations] = useState<number[]>([]);

  useEffect(() => {
    // 重い計算を実行
    const results = data.slice(0, 1000).map((_, i) => heavyCalculation(i + 1));
    setCalculations(results);
  }, [data]);

  return (
    <div>
      <h2>Heavy Calculations Results</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: "5px" }}>
        {calculations.map((calc, i) => (
          <div key={i} style={{ padding: "5px", border: "1px solid #ccc", fontSize: "10px" }}>
            {calc.toFixed(2)}
          </div>
        ))}
      </div>
    </div>
  );
};

// 大量のアイコンを表示するコンポーネント
const IconWall = () => {
  const iconNames = Object.keys(lucideIcons).filter(name => 
    name !== 'createLucideIcon' && 
    name !== 'default' && 
    typeof (lucideIcons as any)[name] === 'function'
  );

  return (
    <div>
      <h2>All Lucide Icons (Bundle Size Killer)</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(20, 1fr)", gap: "10px", maxHeight: "400px", overflow: "auto" }}>
        {iconNames.slice(0, 200).map((iconName) => {
          const IconComponent = (lucideIcons as any)[iconName];
          return (
            <div key={iconName} style={{ textAlign: "center", padding: "5px" }}>
              <IconComponent size={16} />
              <div style={{ fontSize: "8px", marginTop: "2px" }}>
                {iconName}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 大量のDOMノードを生成するコンポーネント
const DOMFlooder = ({ count }: { count: number }) => {
  const items = Array.from({ length: count }, (_, i) => i);
  
  return (
    <div>
      <h2>DOM Flooder ({count} elements)</h2>
      <div style={{ maxHeight: "300px", overflow: "auto" }}>
        {items.map((i) => (
          <div key={i} style={{ padding: "2px", borderBottom: "1px solid #eee" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Item {i}</span>
              <span>{MASSIVE_DATA[i]?.description.slice(0, 50)}...</span>
            </div>
            <div style={{ fontSize: "10px", color: "#666" }}>
              Tags: {MASSIVE_DATA[i]?.metadata.tags.slice(0, 3).join(", ")}...
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 無駄な再レンダリングを発生させるコンポーネント
const ReRenderHell = () => {
  const [counter, setCounter] = useState(0);
  const [data, setData] = useState(MASSIVE_DATA);

  // 毎秒カウンターを更新（無駄な再レンダリング）
  useEffect(() => {
    const interval = setInterval(() => {
      setCounter(c => c + 1);
      // データも無駄に更新
      setData([...MASSIVE_DATA]);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h2>Re-render Hell (Counter: {counter})</h2>
      <p>This component re-renders every second with massive data</p>
      <div style={{ fontSize: "12px" }}>
        Current data items: {data.length}
      </div>
    </div>
  );
};

export default function HeavyPage() {
  const [showAll, setShowAll] = useState(false);
  const [domCount, setDomCount] = useState(1000);

  return (
    <main style={{ padding: "20px" }}>
      <h1>🐌 Heavy Page - Performance Nightmare</h1>
      <p style={{ color: "red", marginBottom: "20px" }}>
        ⚠️ This page demonstrates terrible performance practices and huge bundle size
      </p>

      <div style={{ marginBottom: "20px" }}>
        <a
          href="/"
          style={{
            margin: "10px",
            padding: "10px",
            display: "inline-block",
            backgroundColor: "#333",
            color: "white",
            textDecoration: "none",
            borderRadius: "5px",
          }}
        >
          ← Back to Home
        </a>
        <a
          href="/light"
          style={{
            margin: "10px",
            padding: "10px",
            display: "inline-block",
            backgroundColor: "#28a745",
            color: "white",
            textDecoration: "none",
            borderRadius: "5px",
          }}
        >
          🚀 Go to Light Version
        </a>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={() => setShowAll(!showAll)}
          style={{
            margin: "10px",
            padding: "10px",
            backgroundColor: "#dc3545",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          {showAll ? "Hide" : "Show"} All Heavy Components
        </button>
        
        <input
          type="range"
          min="500"
          max="5000"
          step="500"
          value={domCount}
          onChange={(e) => setDomCount(Number(e.target.value))}
          style={{ margin: "10px" }}
        />
        <span>DOM Elements: {domCount}</span>
      </div>

      {/* 常に表示される重いコンポーネント */}
      <ReRenderHell />
      
      <div style={{ marginTop: "20px" }}>
        <IconWall />
      </div>

      {showAll && (
        <div>
          <div style={{ marginTop: "20px" }}>
            <HeavyRenderer data={MASSIVE_DATA} />
          </div>
          
          <div style={{ marginTop: "20px" }}>
            <DOMFlooder count={domCount} />
          </div>
        </div>
      )}

      <div style={{ marginTop: "20px", padding: "15px", backgroundColor: "#ffe6e6", borderRadius: "5px" }}>
        <h3>🔥 Performance Issues</h3>
        <ul>
          <li>All Lucide icons imported (huge bundle size)</li>
          <li>Massive data array (10,000+ items) loaded upfront</li>
          <li>Heavy calculations on every render</li>
          <li>Unnecessary re-renders every second</li>
          <li>No virtualization for large lists</li>
          <li>No code splitting or lazy loading</li>
          <li>Inefficient DOM manipulation</li>
        </ul>
      </div>
    </main>
  );
}
