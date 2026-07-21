import { useEffect, useState } from "react";
import axios from "axios";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

export default function ParkingChart() {
  const [forecast, setForecast] = useState<any[]>([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/v1/daily-forecast/")
      .then((res) => {
        setForecast(res.data);
      });
  }, []);

  const data = {
    labels: forecast.map((x) => x.date),
    datasets: [
      {
        label: "Parking %",
        data: forecast.map((x) => x.parking_percent),
      },
    ],
  };

  return (
    <div className="bg-white rounded-xl shadow p-5">
      <Bar data={data} />
    </div>
  );
}