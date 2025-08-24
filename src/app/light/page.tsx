"use client";

import { useState, useEffect, useMemo, useCallback, memo } from "react";
import dynamic from "next/dynamic";
import { Search, Home, Zap } from "lucide-react";

// 動的インポートでコンポーネントを遅延読み込み
const HeavyCalculator = dynamic(() => import("@/components/light/HeavyCalculator"), {
  loading: () => <div>Loading calculator...</div>,
});

const VirtualizedList = dynamic(() => import("@/components/light/VirtualizedList"), {
  loading: () => <div>Loading list...</div>,
});

const OptimizedIconWall = dynamic(() => import("@/components/light/OptimizedIconWall"), {
  loading: () => <div>Loading icons...</div>,
});

// 必要な時のみデータを生成する関数
const generateData = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    name: `Item ${i}`,
    description: `Description for item ${i}`,
    score: Math.floor(Math.random() * 100),
  }));
};

// メモ化されたカウンターコンポーネント
const OptimizedCounter = memo(({ initialCount }: { initialCount: number }) => {
  const [count, setCount] = useState(initialCount);

  // カウンターは手動更新のみ
  const increment = useCallback(() => {
    setCount(c => c + 1);
  }, []);

  return (
    <div style={{ padding: "15px", backgroundColor: "#e8f5e8", borderRadius: "5px", marginBottom: "20px" }}>
      <h2>Optimized Counter: {count}</h2>
      <button
        onClick={increment}
        style={{
          padding: "8px 16px",
          backgroundColor: "#28a745",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Increment
      </button>
      <p style={{ fontSize: "12px", color: "#666", marginTop: "8px" }}>
        This counter only re-renders when manually updated
      </p>
    </div>
  );
});

OptimizedCounter.displayName = "OptimizedCounter";

// 検索機能付きデータ表示コンポーネント
const SearchableData = memo(() => {
  const [searchTerm, setSearchTerm] = useState("");
  const [itemCount, setItemCount] = useState(100);

  // データ生成をメモ化
  const data = useMemo(() => generateData(itemCount), [itemCount]);

  // 検索結果をメモ化
  const filteredData = useMemo(() => {
    if (!searchTerm) return data.slice(0, 20); // 最初は20件のみ表示
    return data.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [data, searchTerm]);

  const handleSearch = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  }, []);

  return (
    <div>
      <div style={{ marginBottom: "15px", display: "flex", alignItems: "center", gap: "10px" }}>
        <Search size={16} />
        <input
          type="text"
          placeholder="Search items..."
          value={searchTerm}
          onChange={handleSearch}
          style={{
            padding: "8px",
            border: "1px solid #ddd",
            borderRadius: "4px",
            width: "200px",
          }}
        />
        <input
          type="range"
          min="50"
          max="1000"
          value={itemCount}
          onChange={(e) => setItemCount(Number(e.target.value))}
          style={{ width: "100px" }}
        />
        <span style={{ fontSize: "12px" }}>Items: {itemCount}</span>
      </div>

      <div style={{ fontSize: "12px", color: "#666", marginBottom: "10px" }}>
        Showing {filteredData.length} of {data.length} items
      </div>

      <div style={{ maxHeight: "300px", overflow: "auto", border: "1px solid #eee", borderRadius: "4px" }}>
        {filteredData.map((item) => (
          <div key={item.id} style={{ padding: "8px", borderBottom: "1px solid #f5f5f5" }}>
            <div style={{ fontWeight: "500" }}>{item.name}</div>
            <div style={{ fontSize: "12px", color: "#666" }}>{item.description}</div>
            <div style={{ fontSize: "10px", color: "#999" }}>Score: {item.score}</div>
          </div>
        ))}
      </div>
    </div>
  );
});

SearchableData.displayName = "SearchableData";

export default function LightPage() {
  const [activeTab, setActiveTab] = useState("counter");
  const [showAdvanced, setShowAdvanced] = useState(false);

  const renderTabContent = useCallback(() => {
    switch (activeTab) {
      case "counter":
        return <OptimizedCounter initialCount={0} />;
      case "search":
        return <SearchableData />;
      case "calculator":
        return showAdvanced ? <HeavyCalculator /> : null;
      case "list":
        return showAdvanced ? <VirtualizedList /> : null;
      case "icons":
        return showAdvanced ? <OptimizedIconWall /> : null;
      default:
        return <OptimizedCounter initialCount={0} />;
    }
  }, [activeTab, showAdvanced]);

  return (
    <main style={{ padding: "20px" }}>
      <h1 style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <Zap size={24} color="#28a745" />
        Light Page - Optimized Performance
      </h1>
      <p style={{ color: "#28a745", marginBottom: "20px" }}>
        ⚡ This page demonstrates optimized performance practices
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
          <Home size={16} style={{ display: "inline", marginRight: "5px" }} />
          Back to Home
        </a>
        <a
          href="/heavy"
          style={{
            margin: "10px",
            padding: "10px",
            display: "inline-block",
            backgroundColor: "#dc3545",
            color: "white",
            textDecoration: "none",
            borderRadius: "5px",
          }}
        >
          🐌 Compare with Heavy Version
        </a>
      </div>

      {/* タブナビゲーション */}
      <div style={{ marginBottom: "20px", borderBottom: "1px solid #eee" }}>
        {[
          { id: "counter", label: "Counter" },
          { id: "search", label: "Search" },
          { id: "calculator", label: "Calculator" },
          { id: "list", label: "Virtual List" },
          { id: "icons", label: "Icons" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: "10px 15px",
              margin: "0 5px 10px 0",
              backgroundColor: activeTab === tab.id ? "#007bff" : "#f8f9fa",
              color: activeTab === tab.id ? "white" : "#333",
              border: "1px solid #ddd",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 高度な機能のトグル */}
      {["calculator", "list", "icons"].includes(activeTab) && (
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <input
              type="checkbox"
              checked={showAdvanced}
              onChange={(e) => setShowAdvanced(e.target.checked)}
            />
            Load advanced components (dynamic import)
          </label>
        </div>
      )}

      {/* タブコンテンツ */}
      <div style={{ minHeight: "300px" }}>
        {renderTabContent()}
      </div>

      <div style={{ marginTop: "20px", padding: "15px", backgroundColor: "#e8f5e8", borderRadius: "5px" }}>
        <h3>✅ Performance Optimizations</h3>
        <ul>
          <li>Dynamic imports for heavy components</li>
          <li>React.memo for preventing unnecessary re-renders</li>
          <li>useMemo for expensive calculations</li>
          <li>useCallback for stable function references</li>
          <li>Virtualization for large lists</li>
          <li>Tree-shaking friendly imports</li>
          <li>Lazy loading of non-critical features</li>
          <li>Efficient state management</li>
        </ul>
      </div>
    </main>
  );
}