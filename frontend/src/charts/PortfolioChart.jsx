import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

const PortfolioChart = ({ points = [] }) => {
  const data = {
    labels: points.map((p) => p.date),
    datasets: [
      {
        label: 'Portfolio Growth',
        data: points.map((p) => p.value),
        borderColor: '#34d399'
      }
    ]
  };

  return <Line data={data} />;
};

export default PortfolioChart;
