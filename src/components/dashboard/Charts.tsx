"use client";

import { Line, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export function LineChart({ data }: { data: any }) {
  return <Line data={data} options={{ responsive: true, maintainAspectRatio: false }} />;
}

export function PieChart({ data }: { data: any }) {
  return <Pie data={data} options={{ responsive: true, maintainAspectRatio: false }} />;
}