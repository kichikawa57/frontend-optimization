"use client";

import { useState, useMemo, useCallback } from "react";
import { Calculator } from "lucide-react";

// Web Worker用の計算関数（文字列として定義）
const workerScript = `
  self.onmessage = function(e) {
    const { iterations, complexity } = e.data;
    let result = 0;
    
    for (let i = 0; i < iterations; i++) {
      result += Math.sqrt(i) * Math.sin(i * complexity) * Math.cos(i * complexity);
    }
    
    self.postMessage(result);
  };
`;

export default function HeavyCalculator() {
  const [iterations, setIterations] = useState(1000);
  const [complexity, setComplexity] = useState(1);
  const [result, setResult] = useState<number | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  // Web Workerを使用した非同期計算
  const calculateWithWorker = useCallback(async () => {
    setIsCalculating(true);
    
    try {
      const blob = new Blob([workerScript], { type: "application/javascript" });
      const workerUrl = URL.createObjectURL(blob);
      const worker = new Worker(workerUrl);
      
      const calculation = new Promise<number>((resolve) => {
        worker.onmessage = (e) => {
          resolve(e.data);
          worker.terminate();
          URL.revokeObjectURL(workerUrl);
        };
      });
      
      worker.postMessage({ iterations, complexity });
      const calculationResult = await calculation;
      
      setResult(calculationResult);
    } catch (error) {
      console.error("Calculation error:", error);
      // フォールバック: メインスレッドで計算
      let fallbackResult = 0;
      const maxIterations = Math.min(iterations, 10000); // 制限付き
      for (let i = 0; i < maxIterations; i++) {
        fallbackResult += Math.sqrt(i) * Math.sin(i * complexity) * Math.cos(i * complexity);
      }
      setResult(fallbackResult);
    } finally {
      setIsCalculating(false);
    }
  }, [iterations, complexity]);

  // 結果の表示形式をメモ化
  const formattedResult = useMemo(() => {
    if (result === null) return "No calculation yet";
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(result);
  }, [result]);

  return (
    <div style={{ padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
      <h2 style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <Calculator size={20} />
        Heavy Calculator (Web Worker)
      </h2>
      
      <div style={{ marginBottom: "15px" }}>
        <div style={{ marginBottom: "10px" }}>
          <label style={{ display: "block", marginBottom: "5px" }}>
            Iterations: {iterations.toLocaleString()}
          </label>
          <input
            type="range"
            min="1000"
            max="100000"
            step="1000"
            value={iterations}
            onChange={(e) => setIterations(Number(e.target.value))}
            style={{ width: "100%" }}
          />
        </div>
        
        <div style={{ marginBottom: "10px" }}>
          <label style={{ display: "block", marginBottom: "5px" }}>
            Complexity: {complexity}
          </label>
          <input
            type="range"
            min="1"
            max="10"
            step="1"
            value={complexity}
            onChange={(e) => setComplexity(Number(e.target.value))}
            style={{ width: "100%" }}
          />
        </div>
      </div>

      <button
        onClick={calculateWithWorker}
        disabled={isCalculating}
        style={{
          padding: "10px 20px",
          backgroundColor: isCalculating ? "#6c757d" : "#007bff",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: isCalculating ? "not-allowed" : "pointer",
          marginBottom: "15px",
        }}
      >
        {isCalculating ? "Calculating..." : "Start Heavy Calculation"}
      </button>

      <div style={{ padding: "10px", backgroundColor: "#f8f9fa", borderRadius: "4px" }}>
        <strong>Result: </strong>
        <span style={{ fontFamily: "monospace" }}>{formattedResult}</span>
      </div>

      <div style={{ marginTop: "10px", fontSize: "12px", color: "#666" }}>
        💡 This calculation runs in a Web Worker to avoid blocking the UI thread
      </div>
    </div>
  );
}