"use client";

import { useState, useEffect } from "react";
import * as React from "react";
import * as lucideIcons from "lucide-react";

// 🔥 大量の不要なデータを含む巨大なオブジェクト（メモリリーク原因）
const MASSIVE_DATA = Array.from({ length: 1 }, (_, i) => ({
  id: i,
  name: `非常に長いアイテム名称データ ${i} - この文字列は意図的に長くして無駄なメモリを使用します`,
  description: `アイテム ${i} の詳細説明。Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. この日本語テキストも追加でメモリを消費させるためのダミーデータです。`,
  metadata: {
    tags: Array.from(
      { length: 1 },
      (_, j) =>
        `tag-category-${i}-subcategory-${j}-${Math.random().toString(36)}`
    ),
    properties: Object.fromEntries(
      Array.from({ length: 50 }, (_, k) => [
        `property-${k}-${i}`,
        `非常に長い値のデータ-${i}-${k}-${new Date().toISOString()}`,
      ])
    ),
    nestedData: {
      level1: {
        level2: {
          level3: {
            level4: {
              level5: {
                data: Array.from({ length: 1 }, (_, l) => ({
                  index: l,
                  value: l * i,
                  timestamp: Date.now(),
                  randomData: Math.random().toString(36).repeat(10),
                })),
              },
            },
          },
        },
      },
    },
    // さらに無駄なデータを追加
    wasteData: new Array(1).fill(0).map(() => ({
      id: Math.random(),
      data: new Array(100).fill("waste").join(""),
    })),
  },
}));

// 🔥 グローバル変数でメモリリーク
let globalLeakyArray: any[] = [];
let intervalId: NodeJS.Timeout;

// 🔥 超重い計算を行う関数（意図的にCPUを占有）
const heavyCalculation = (n: number) => {
  let result = 0;
  // より重い計算に変更
  for (let i = 0; i < n * 500000; i++) {
    result += Math.sqrt(i) * Math.sin(i) * Math.cos(i) * Math.tan(i);
    // 無駄なDOM操作でさらに重くする
    if (i % 10000 === 0) {
      document.body.style.opacity = String(Math.random());
    }
  }
  // メモリリークを発生させる
  globalLeakyArray.push(new Array(1000).fill(result));
  return result;
};

// 🔥 ブロッキングな同期処理関数
const blockingOperation = () => {
  const start = Date.now();
  // 3秒間CPUを占有
  while (Date.now() - start < 3000) {
    Math.random() * Math.random();
  }
  return "処理完了";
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
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(10, 1fr)",
          gap: "5px",
        }}
      >
        {calculations.map((calc, i) => (
          <div
            key={i}
            style={{
              padding: "5px",
              border: "1px solid #ccc",
              fontSize: "10px",
            }}
          >
            {calc.toFixed(2)}
          </div>
        ))}
      </div>
    </div>
  );
};

// 大量のアイコンを表示するコンポーネント
const IconWall = () => {
  const iconNames = Object.keys(lucideIcons).filter(
    (name) =>
      name !== "createLucideIcon" &&
      name !== "default" &&
      typeof (lucideIcons as any)[name] === "function"
  );

  return (
    <div>
      <h2>All Lucide Icons (Bundle Size Killer)</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(20, 1fr)",
          gap: "10px",
          maxHeight: "400px",
          overflow: "auto",
        }}
      >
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
          <div
            key={i}
            style={{ padding: "2px", borderBottom: "1px solid #eee" }}
          >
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

// 🔥 無駄な再レンダリングを発生させるコンポーネント
const ReRenderHell = () => {
  const [counter, setCounter] = useState(0);
  const [data, setData] = useState(MASSIVE_DATA);
  const [memoryWaste, setMemoryWaste] = useState<any[]>([]);

  // 毎秒カウンターを更新（無駄な再レンダリング）
  useEffect(() => {
    intervalId = setInterval(() => {
      setCounter((c) => c + 1);
      // データも無駄に更新（メモリリーク）
      setData([
        ...MASSIVE_DATA,
        ...Array.from({ length: 1 }, (_, i) => ({
          id: MASSIVE_DATA.length + i,
          name: `Waste Item ${i}`,
          description: `Waste description ${i}`,
          metadata: {
            tags: [`waste-${i}`],
            properties: { waste: "true" },
            nestedData: {
              level1: {
                level2: { level3: { level4: { level5: { data: [] } } } },
              },
            },
            wasteData: [],
          },
        })),
      ]);
      // さらにメモリリークを発生
      setMemoryWaste((prev) => [...prev, new Array(1000).fill(Math.random())]);
    }, 500); // より頻繁に更新

    return () => clearInterval(intervalId);
  }, []);

  // 🔥 意図的にブロッキング処理を実行
  const handleBlockingClick = () => {
    const result = blockingOperation();
    alert(result);
  };

  return (
    <div>
      <h2>🔥 Re-render Hell (Counter: {counter})</h2>
      <p style={{ color: "red" }}>
        このコンポーネントは0.5秒ごとに大量データで再レンダリング
      </p>
      <div style={{ fontSize: "12px" }}>
        Current data items: {data.length} | Memory waste arrays:{" "}
        {memoryWaste.length}
      </div>
      <button
        onClick={handleBlockingClick}
        style={{
          padding: "10px",
          backgroundColor: "#dc3545",
          color: "white",
          border: "none",
          borderRadius: "4px",
          margin: "10px 0",
          cursor: "pointer",
        }}
      >
        🔥 3秒間UIをブロック
      </button>
      <div style={{ fontSize: "10px", color: "#999" }}>
        グローバル配列サイズ: {globalLeakyArray.length}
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
        ⚠️ This page demonstrates terrible performance practices and huge bundle
        size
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

      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          backgroundColor: "#ffe6e6",
          borderRadius: "5px",
        }}
      >
        <h3>🔥 このページの意図的なパフォーマンス問題</h3>
        <ul style={{ fontSize: "14px", lineHeight: "1.6" }}>
          <li>
            <strong>🎯 バンドルサイズ肥大化:</strong>{" "}
            Lucide全アイコンの一括import (数MB)
          </li>
          <li>
            <strong>🎯 メモリリーク:</strong>{" "}
            5万件の巨大データ配列をメモリに常駐
          </li>
          <li>
            <strong>🎯 CPU占有:</strong> レンダリング毎の超重い計算処理
          </li>
          <li>
            <strong>🎯 頻繁な再レンダリング:</strong> 0.5秒毎の無駄な状態更新
          </li>
          <li>
            <strong>🎯 ブロッキング処理:</strong>{" "}
            UIを3秒間フリーズさせる同期処理
          </li>
          <li>
            <strong>🎯 無駄なDOM操作:</strong> 計算中の不要なスタイル変更
          </li>
          <li>
            <strong>🎯 仮想化なし:</strong> 大量要素の一括DOM描画
          </li>
          <li>
            <strong>🎯 コード分割なし:</strong> 全依存関係の初期読み込み
          </li>
          <li>
            <strong>🎯 グローバル汚染:</strong>{" "}
            クリーンアップされないグローバル変数
          </li>
        </ul>
        <div
          style={{
            marginTop: "15px",
            padding: "10px",
            backgroundColor: "#fff",
            borderRadius: "4px",
            border: "1px solid #dc3545",
          }}
        >
          <p style={{ margin: 0, fontSize: "12px", color: "#dc3545" }}>
            <strong>⚠️ 実際の開発では絶対に避けるべき実装パターンです</strong>
          </p>
        </div>
      </div>
    </main>
  );
}
