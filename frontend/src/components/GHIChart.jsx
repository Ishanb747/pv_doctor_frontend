import { Line } from "react-chartjs-2";
import { Chart as ChartJS, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, Filler } from "chart.js";

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend, Filler);

export default function GHIChart({ data, dark }) {
  const color = dark ? "#f97316" : "#0d9488";
  const bg = dark ? "#0f0f0f" : "#fff";
  const tick = dark ? "#9ca3af" : "#64748b";
  const grid = dark ? "#1a1a1a" : "#f1f5f9";

  const chartData = {
    labels: data.map(d => d.Date),
    datasets: [
      {
        label: "GHI (W/m²)",
        data: data.map(d => d.GHI),
        borderColor: color,
        backgroundColor: dark
          ? "rgba(249,115,22,0.07)"
          : "rgba(13,148,136,0.07)",
        fill: true,
        tension: 0.4,
        pointRadius: data.length > 30 ? 0 : 4,
        pointHoverRadius: 6,
        pointBackgroundColor: color,
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    plugins: {
      legend: { labels: { color: tick } },
      tooltip: {
        backgroundColor: bg,
        titleColor: color,
        bodyColor: tick,
        borderColor: color,
        borderWidth: 1,
        padding: 10,
      },
    },
    scales: {
      x: {
        ticks: { color: tick, maxTicksLimit: 10 },
        grid: { color: grid },
      },
      y: {
        ticks: { color: tick },
        grid: { color: grid },
      },
    },
  };

  if (data.length === 0) {
    return (
      <div
        className={`h-[400px] flex items-center justify-center rounded-2xl border ${
          dark
            ? "bg-neutral-900 border-neutral-800"
            : "bg-white border-gray-200"
        }`}
      >
        <p className={dark ? "text-gray-400" : "text-gray-500"}>
          No data for this range
        </p>
      </div>
    );
  }

  return (
    <div
      className={`h-[400px] p-6 rounded-2xl border ${
        dark
          ? "bg-neutral-900 border-neutral-800"
          : "bg-white border-gray-200"
      }`}
    >
      <Line data={chartData} options={options} />
    </div>
  );
}