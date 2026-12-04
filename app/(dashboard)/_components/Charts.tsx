'use client';

import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  type ChartOptions,
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import type { MonthlyPoint } from '@/lib/dashboard/data';

ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
);

// Canvas can't read CSS variables, so the brand palette is mirrored here.
const INK = '#0b1014';
const LIME = '#c9f14c';
const GRAY = '#d5dadd';
const GRID = 'rgba(94, 102, 108, 0.14)';
const TICK = '#5e666c';

const tooltip = {
  backgroundColor: INK,
  titleColor: '#f5f5f5',
  bodyColor: '#f5f5f5',
  padding: 10,
  cornerRadius: 10,
  boxPadding: 4,
} as const;

const axes = {
  x: { grid: { display: false }, border: { display: false }, ticks: { color: TICK } },
  y: {
    grid: { color: GRID },
    border: { display: false },
    ticks: { color: TICK },
    beginAtZero: true,
  },
} as const;

const legend = {
  position: 'bottom',
  labels: { usePointStyle: true, pointStyle: 'circle', boxWidth: 8, color: TICK, padding: 18 },
} as const;

type Props = { data: readonly MonthlyPoint[] };

const BASE = { responsive: true, maintainAspectRatio: false } as const;
const SHARED_HOVER = { mode: 'index', intersect: false } as const;
const labelsOf = (data: readonly MonthlyPoint[]) => data.map((d) => d.month);

export function GrowthChart({ data }: Props) {
  const options: ChartOptions<'line'> = {
    ...BASE,
    interaction: SHARED_HOVER,
    plugins: { legend, tooltip },
    scales: axes,
  };
  return (
    <Line
      aria-label="Line chart of total users and subscriptions by month"
      role="img"
      options={options}
      data={{
        labels: labelsOf(data),
        datasets: [
          {
            label: 'Total users',
            data: data.map((d) => d.users),
            borderColor: INK,
            backgroundColor: 'rgba(11, 16, 20, 0.06)',
            fill: true,
            tension: 0.35,
            pointRadius: 0,
            pointHoverRadius: 5,
            borderWidth: 2.5,
          },
          {
            label: 'Subscriptions',
            data: data.map((d) => d.subscriptions),
            borderColor: '#8fb41a',
            backgroundColor: 'transparent',
            tension: 0.35,
            pointRadius: 0,
            pointHoverRadius: 5,
            borderWidth: 2.5,
          },
        ],
      }}
    />
  );
}

export function RevenueChart({ data }: Props) {
  const options: ChartOptions<'bar'> = {
    ...BASE,
    plugins: {
      legend: { display: false },
      tooltip: {
        ...tooltip,
        callbacks: { label: (ctx) => ` $${Number(ctx.parsed.y).toLocaleString('en-US')}` },
      },
    },
    scales: {
      ...axes,
      y: { ...axes.y, ticks: { color: TICK, callback: (v) => `$${v}` } },
    },
  };
  return (
    <Bar
      aria-label="Bar chart of monthly recurring revenue"
      role="img"
      options={options}
      data={{
        labels: labelsOf(data),
        datasets: [
          {
            label: 'MRR',
            data: data.map((d) => d.mrr),
            backgroundColor: data.map((_, i) => (i === data.length - 1 ? LIME : INK)),
            borderRadius: 8,
            borderSkipped: false,
            maxBarThickness: 28,
          },
        ],
      }}
    />
  );
}

export function PlanMixChart({ mix }: { mix: readonly { plan: string; count: number }[] }) {
  const options: ChartOptions<'doughnut'> = {
    ...BASE,
    cutout: '68%',
    plugins: { legend, tooltip },
  };
  return (
    <Doughnut
      aria-label="Doughnut chart of users by plan"
      role="img"
      options={options}
      data={{
        labels: mix.map((m) => m.plan),
        datasets: [
          {
            data: mix.map((m) => m.count),
            backgroundColor: [GRAY, INK, LIME],
            borderWidth: 0,
            hoverOffset: 6,
          },
        ],
      }}
    />
  );
}

export function PaidChart({ data }: Props) {
  const options: ChartOptions<'bar'> = {
    ...BASE,
    interaction: SHARED_HOVER,
    plugins: { legend, tooltip },
    scales: { x: { ...axes.x, stacked: true }, y: { ...axes.y, stacked: true } },
  };
  return (
    <Bar
      aria-label="Stacked bar chart of paid users by plan per month"
      role="img"
      options={options}
      data={{
        labels: labelsOf(data),
        datasets: [
          { label: 'Pro', data: data.map((d) => d.pro), backgroundColor: INK, maxBarThickness: 28 },
          {
            label: 'Business',
            data: data.map((d) => d.business),
            backgroundColor: LIME,
            maxBarThickness: 28,
            borderRadius: { topLeft: 8, topRight: 8 },
          },
        ],
      }}
    />
  );
}
