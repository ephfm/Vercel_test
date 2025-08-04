import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register Chart.js components
ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend
);

/**
 * Map moods to numeric scores for charting.  Higher scores represent more positive moods.
 */
const moodScoreMap = {
  Happy: 5,
  Excited: 4.5,
  Neutral: 3,
  Tired: 2,
  Anxious: 2,
  Sad: 1.5,
  Angry: 1,
};

function computeDailyAverages(entries) {
  const daily = {};
  entries.forEach((entry) => {
    const date = new Date(entry.timestamp);
    const dayKey = date.toISOString().split('T')[0];
    const score = moodScoreMap[entry.mood] ?? 3;
    if (!daily[dayKey]) {
      daily[dayKey] = [];
    }
    daily[dayKey].push(score);
  });
  const labels = Object.keys(daily).sort();
  const data = labels.map((day) => {
    const arr = daily[day];
    const avg = arr.reduce((sum, val) => sum + val, 0) / arr.length;
    return parseFloat(avg.toFixed(2));
  });
  return { labels, data };
}

/**
 * Line chart showing mood averages by day.  If there are fewer than two entries,
 * the chart is not rendered.
 *
 * @param {object} props
 * @param {import('../types').MoodEntry[]} props.entries
 */
export default function MoodChart({ entries }) {
  if (!entries || entries.length < 2) {
    return null;
  }
  const { labels, data } = computeDailyAverages(entries);
  const chartData = {
    labels,
    datasets: [
      {
        label: 'Average Mood (1–5)',
        data,
        fill: false,
        borderColor: '#0070f3',
        backgroundColor: '#0070f3',
        tension: 0.2,
      },
    ],
  };
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Mood Trend Over Time',
      },
    },
    scales: {
      y: {
        title: {
          display: true,
          text: 'Average Mood Score',
        },
        min: 1,
        max: 5,
        ticks: {
          stepSize: 1,
        },
      },
      x: {
        title: {
          display: true,
          text: 'Date',
        },
      },
    },
  };
  return (
    <div className="chart-container">
      <Line data={chartData} options={options} />
    </div>
  );
}