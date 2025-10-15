"use client";
import h377, { Heatmap } from "heatmap.js";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const heatmap = useRef(null);
  const container = useRef<Heatmap<string, string, string> | null>(null);

  function initHeatmap() {
    if (heatmap.current !== null) {
      return heatmap.current;
    }
    if (container.current !== null) {
      heatmap.current = h377.create<string, string, string>({
        container: container.current,
      });
    }
  }

  const [data, setData] = useState([]);

  useEffect(() => {
    initHeatmap();

    if (heatmap.current && data) {
      heatmap.current.setData({
        max: 5,
        data: data,
      });
    }
  }, [data]);

  useEffect(() => {
    // Simulate fetching or generating heatmap data
    const generateData = () => {
      const points = [];
      for (let i = 0; i < 20; i++) {
        points.push({
          x: Math.floor(Math.random() * 800), // Example x coordinate
          y: Math.floor(Math.random() * 500), // Example y coordinate
          value: Math.floor(Math.random() * 5), // Example value
        });
      }
      setData(points);
    };

    generateData();
  }, []);
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      this is heatmap
      <div
        ref={container}
        id="heatmap-wrapper"
        className="w-full h-96 bg-amber-50"
      >
        <div id="heatmap" className="h-full w-full"></div>
      </div>
    </div>
  );
}
