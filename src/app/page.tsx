"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";

const HeavyComponent = dynamic(() => import("@/components/HeavyComponent"), {
  loading: () => <p>Loading heavy component...</p>,
});

const LazyChart = dynamic(() => import("@/components/LazyChart"), {
  loading: () => <p>Loading chart...</p>,
});

const DynamicModal = dynamic(() => import("@/components/DynamicModal"), {
  loading: () => <p>Loading modal...</p>,
});

export default function Home() {
  const [showHeavy, setShowHeavy] = useState(false);
  const [showChart, setShowChart] = useState(false);
  const [showModal, setShowModal] = useState(false);

  return (
    <main style={{ padding: "20px" }}>
      <h1>Dynamic Import Performance Test</h1>

      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={() => setShowHeavy(!showHeavy)}
          style={{ margin: "10px", padding: "10px" }}
        >
          Toggle Heavy Component
        </button>

        <button
          onClick={() => setShowChart(!showChart)}
          style={{ margin: "10px", padding: "10px" }}
        >
          Toggle Chart
        </button>

        <button
          onClick={() => setShowModal(!showModal)}
          style={{ margin: "10px", padding: "10px" }}
        >
          Toggle Modal
        </button>

        <a
          href="/dynamic-page"
          style={{
            margin: "10px",
            padding: "10px",
            display: "inline-block",
            backgroundColor: "#0070f3",
            color: "white",
            textDecoration: "none",
            borderRadius: "5px",
          }}
        >
          Go to Dynamic Page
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
          🐌 Heavy Page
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
          ⚡ Light Page
        </a>
        <Link href="/prefetch01">Prefetch01</Link>
        <Link href="/prefetch02">Prefetch02</Link>
      </div>

      {showHeavy && <HeavyComponent />}
      {showChart && <LazyChart />}
      {showModal && <DynamicModal onClose={() => setShowModal(false)} />}
    </main>
  );
}
