"use client";

import { useState, useMemo, useCallback } from "react";
import { 
  Search, 
  Heart, 
  Star, 
  Home, 
  User, 
  Settings, 
  Bell, 
  Mail, 
  Calendar, 
  Camera,
  Edit,
  Trash2,
  Download,
  Upload,
  Play,
  Pause,
  Volume2,
  Battery,
  Wifi,
  Bluetooth,
} from "lucide-react";

// 必要なアイコンのみを個別インポート（tree-shaking対応）
const ICON_COMPONENTS = {
  Search,
  Heart,
  Star,
  Home,
  User,
  Settings,
  Bell,
  Mail,
  Calendar,
  Camera,
  Edit,
  Trash2,
  Download,
  Upload,
  Play,
  Pause,
  Volume2,
  Battery,
  Wifi,
  Bluetooth,
} as const;

type IconName = keyof typeof ICON_COMPONENTS;

interface IconInfo {
  name: IconName;
  category: string;
  description: string;
}

const ICON_DATA: IconInfo[] = [
  { name: "Search", category: "Interface", description: "Search and find" },
  { name: "Heart", category: "Social", description: "Like and favorite" },
  { name: "Star", category: "Social", description: "Rating and bookmark" },
  { name: "Home", category: "Navigation", description: "Home page" },
  { name: "User", category: "Account", description: "User profile" },
  { name: "Settings", category: "Interface", description: "Configuration" },
  { name: "Bell", category: "Communication", description: "Notifications" },
  { name: "Mail", category: "Communication", description: "Email messages" },
  { name: "Calendar", category: "Time", description: "Date and events" },
  { name: "Camera", category: "Media", description: "Photo capture" },
  { name: "Edit", category: "Actions", description: "Edit content" },
  { name: "Trash2", category: "Actions", description: "Delete items" },
  { name: "Download", category: "Transfer", description: "Download files" },
  { name: "Upload", category: "Transfer", description: "Upload files" },
  { name: "Play", category: "Media", description: "Play media" },
  { name: "Pause", category: "Media", description: "Pause playback" },
  { name: "Volume2", category: "Media", description: "Audio volume" },
  { name: "Battery", category: "System", description: "Battery status" },
  { name: "Wifi", category: "System", description: "WiFi connection" },
  { name: "Bluetooth", category: "System", description: "Bluetooth connection" },
];

const CATEGORIES = Array.from(new Set(ICON_DATA.map(icon => icon.category)));

export default function OptimizedIconWall() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [iconSize, setIconSize] = useState(24);

  // フィルタリングされたアイコンをメモ化
  const filteredIcons = useMemo(() => {
    let filtered = ICON_DATA;

    // カテゴリフィルター
    if (selectedCategory !== "All") {
      filtered = filtered.filter(icon => icon.category === selectedCategory);
    }

    // 検索フィルター
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(icon => 
        icon.name.toLowerCase().includes(term) ||
        icon.description.toLowerCase().includes(term) ||
        icon.category.toLowerCase().includes(term)
      );
    }

    return filtered;
  }, [searchTerm, selectedCategory]);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  }, []);

  const handleCategoryChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCategory(e.target.value);
  }, []);

  return (
    <div style={{ padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
      <h2 style={{ marginBottom: "15px" }}>Optimized Icon Wall</h2>
      
      {/* 検索とフィルター */}
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <Search size={16} />
          <input
            type="text"
            placeholder="Search icons..."
            value={searchTerm}
            onChange={handleSearchChange}
            style={{
              padding: "6px 10px",
              border: "1px solid #ddd",
              borderRadius: "4px",
              width: "150px",
              fontSize: "14px",
            }}
          />
        </div>
        
        <select
          value={selectedCategory}
          onChange={handleCategoryChange}
          style={{
            padding: "6px 10px",
            border: "1px solid #ddd",
            borderRadius: "4px",
            fontSize: "14px",
          }}
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map(category => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        
        <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <span style={{ fontSize: "12px" }}>Size:</span>
          <input
            type="range"
            min="16"
            max="48"
            step="4"
            value={iconSize}
            onChange={(e) => setIconSize(Number(e.target.value))}
            style={{ width: "80px" }}
          />
          <span style={{ fontSize: "12px" }}>{iconSize}px</span>
        </div>
      </div>

      <div style={{ marginBottom: "10px", fontSize: "12px", color: "#666" }}>
        Showing {filteredIcons.length} of {ICON_DATA.length} icons
      </div>

      {/* アイコングリッド */}
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))", 
        gap: "15px",
        maxHeight: "400px",
        overflow: "auto",
        padding: "10px",
        backgroundColor: "#fafafa",
        borderRadius: "4px",
      }}>
        {filteredIcons.map(({ name, category, description }) => {
          const IconComponent = ICON_COMPONENTS[name];
          return (
            <div
              key={name}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "10px",
                backgroundColor: "white",
                borderRadius: "6px",
                border: "1px solid #eee",
                textAlign: "center",
                cursor: "pointer",
                transition: "transform 0.1s, box-shadow 0.1s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
              title={description}
            >
              <IconComponent size={iconSize} color="#333" />
              <div style={{ fontSize: "11px", fontWeight: "500", marginTop: "6px" }}>
                {name}
              </div>
              <div style={{ fontSize: "9px", color: "#666", marginTop: "2px" }}>
                {category}
              </div>
            </div>
          );
        })}
      </div>

      {filteredIcons.length === 0 && (
        <div style={{ 
          textAlign: "center", 
          padding: "40px", 
          color: "#666",
          fontSize: "14px" 
        }}>
          No icons found matching your search criteria
        </div>
      )}

      <div style={{ marginTop: "15px", fontSize: "12px", color: "#666" }}>
        💡 Only necessary icons are imported, reducing bundle size through tree-shaking
      </div>
    </div>
  );
}