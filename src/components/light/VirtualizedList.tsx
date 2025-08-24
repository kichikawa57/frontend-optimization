"use client";

import { useState, useMemo, useCallback } from "react";
import { List } from "lucide-react";

// シンプルな仮想スクロール実装
interface VirtualizedListProps {
  items: Array<{
    id: number;
    name: string;
    description: string;
    score: number;
  }>;
  itemHeight: number;
  containerHeight: number;
}

function VirtualizedListCore({ items, itemHeight, containerHeight }: VirtualizedListProps) {
  const [scrollTop, setScrollTop] = useState(0);

  // 表示範囲の計算をメモ化
  const visibleRange = useMemo(() => {
    const visibleCount = Math.ceil(containerHeight / itemHeight);
    const startIndex = Math.floor(scrollTop / itemHeight);
    const endIndex = Math.min(startIndex + visibleCount + 2, items.length); // バッファ追加
    
    return {
      startIndex: Math.max(0, startIndex - 1), // 上側バッファ
      endIndex,
      visibleCount,
    };
  }, [scrollTop, itemHeight, containerHeight, items.length]);

  // 表示するアイテムをメモ化
  const visibleItems = useMemo(() => {
    return items.slice(visibleRange.startIndex, visibleRange.endIndex);
  }, [items, visibleRange.startIndex, visibleRange.endIndex]);

  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  }, []);

  const totalHeight = items.length * itemHeight;
  const offsetY = visibleRange.startIndex * itemHeight;

  return (
    <div
      style={{
        height: containerHeight,
        overflow: "auto",
        border: "1px solid #ddd",
        borderRadius: "4px",
      }}
      onScroll={handleScroll}
    >
      <div style={{ height: totalHeight, position: "relative" }}>
        <div style={{ transform: `translateY(${offsetY}px)` }}>
          {visibleItems.map((item, index) => (
            <div
              key={item.id}
              style={{
                height: itemHeight,
                padding: "8px 12px",
                borderBottom: "1px solid #f0f0f0",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: (visibleRange.startIndex + index) % 2 === 0 ? "#fafafa" : "white",
              }}
            >
              <div>
                <div style={{ fontWeight: "500", fontSize: "14px" }}>
                  #{item.id} {item.name}
                </div>
                <div style={{ fontSize: "12px", color: "#666" }}>
                  {item.description}
                </div>
              </div>
              <div style={{ fontSize: "12px", color: "#007bff", fontWeight: "500" }}>
                Score: {item.score}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function VirtualizedList() {
  const [itemCount, setItemCount] = useState(10000);
  const [containerHeight, setContainerHeight] = useState(400);
  
  // 大量のデータを生成（メモ化）
  const items = useMemo(() => {
    return Array.from({ length: itemCount }, (_, i) => ({
      id: i,
      name: `Item ${i.toString().padStart(5, '0')}`,
      description: `This is description for item number ${i}`,
      score: Math.floor(Math.random() * 1000),
    }));
  }, [itemCount]);

  const itemHeight = 60;

  return (
    <div style={{ padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
      <h2 style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "15px" }}>
        <List size={20} />
        Virtualized List
      </h2>
      
      <div style={{ marginBottom: "15px", display: "flex", gap: "20px", alignItems: "center" }}>
        <div>
          <label style={{ display: "block", marginBottom: "5px", fontSize: "12px" }}>
            Items: {itemCount.toLocaleString()}
          </label>
          <input
            type="range"
            min="1000"
            max="50000"
            step="1000"
            value={itemCount}
            onChange={(e) => setItemCount(Number(e.target.value))}
            style={{ width: "150px" }}
          />
        </div>
        
        <div>
          <label style={{ display: "block", marginBottom: "5px", fontSize: "12px" }}>
            Height: {containerHeight}px
          </label>
          <input
            type="range"
            min="200"
            max="600"
            step="50"
            value={containerHeight}
            onChange={(e) => setContainerHeight(Number(e.target.value))}
            style={{ width: "150px" }}
          />
        </div>
      </div>

      <div style={{ marginBottom: "10px", fontSize: "12px", color: "#666" }}>
        Only visible items are rendered. Try scrolling through {itemCount.toLocaleString()} items!
      </div>

      <VirtualizedListCore 
        items={items} 
        itemHeight={itemHeight} 
        containerHeight={containerHeight} 
      />

      <div style={{ marginTop: "10px", fontSize: "12px", color: "#666" }}>
        💡 Virtual scrolling renders only visible items, maintaining smooth performance with large datasets
      </div>
    </div>
  );
}