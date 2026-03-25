import { useState, useEffect } from "react";
import useData from "./Hooks/getData";
import StatCard from "./components/StatCard";
import RangePicker from "./components/RangePicker";
import GHIChart from "./components/GHIChart";

export default function App() {
  const { data, loading, error } = useData();

  const [dark, setDark] = useState(false);
  const [preset, setPreset] = useState(7);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [useCustom, setUseCustom] = useState(false);

  const [sortedData, setSortedData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    if (data) {
      const sorted = [...data].sort((a, b) => {
        return new Date(a.Date) - new Date(b.Date);
      });
      setSortedData(sorted);
    }
  }, [data]);

  useEffect(() => {
    let result = [];

    if (useCustom && startDate && endDate) {
      const from = new Date(startDate);
      const to = new Date(endDate);

      result = sortedData.filter((item) => {
        const currentDate = new Date(item.Date);
        return currentDate >= from && currentDate <= to;
      });
    } else if (preset !== null) {
      result = sortedData.slice(-preset);
    } else {
      result = sortedData;
    }

    setFilteredData(result);
  }, [sortedData, preset, startDate, endDate, useCustom]);

  let max = "—";
  let min = "—";
  let avg = "—";

  if (filteredData.length > 0) {
    const values = filteredData.map((item) => item.GHI);
    const sum = values.reduce((total, val) => total + val, 0);

    max = Math.max(...values).toFixed(2);
    min = Math.min(...values).toFixed(2);
    avg = (sum / values.length).toFixed(2);
  }

  if (loading) return <p className="p-5">Loading...</p>;
  if (error) return <p className="p-5 text-red-500">Error: {error}</p>;

  return (
    <div
      className={`min-h-screen p-5 ${
        dark ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
      <div className="flex justify-between items-center mb-8">
        <div>
          <p
            className={`text-xs tracking-widest ${
              dark ? "text-orange-400" : "text-teal-600"
            }`}
          >
            SOLAR IRRADIANCE MONITOR
          </p>
          <h1 className="text-3xl font-bold mt-1">GHI Dashboard</h1>
        </div>

        <button
          onClick={() => setDark(!dark)}
          className={`px-4 py-1.5 rounded-full text-sm border transition ${
            dark
              ? "bg-neutral-900 text-white border-neutral-700"
              : "bg-white text-black border-gray-300"
          }`}
        >
          {dark ? " Light" : " Dark"}
        </button>
      </div>

      <div className="flex gap-3 mb-5">
        <StatCard label="Maximum" value={max} dark={dark} />
        <StatCard label="Minimum" value={min} dark={dark} />
        <StatCard label="Average" value={avg} dark={dark} />
      </div>

      <RangePicker
        dark={dark}
        preset={preset}
        setPreset={setPreset}
        startDate={startDate}
        setStartDate={setStartDate}
        endDate={endDate}
        setEndDate={setEndDate}
        useCustom={useCustom}
        setUseCustom={setUseCustom}
        count={filteredData.length}
      />

      <GHIChart data={filteredData} dark={dark} />


    </div>
  );
}