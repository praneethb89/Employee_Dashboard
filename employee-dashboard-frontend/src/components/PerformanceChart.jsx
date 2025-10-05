import { useEffect, useRef, useState } from 'react';
import { Chart } from 'chart.js/auto';

const API_URL = 'http://localhost:8080/api';

const PerformanceChart = () => {
    const chartRef = useRef(null);
    const [chartData, setChartData] = useState({ labels: [], data: [] });

    useEffect(() => {
        const fetchChartData = async () => {
            try {
                const response = await fetch(`${API_URL}/dashboard/performance-trends`);
                const data = await response.json();
                
                const labels = data.map(item => new Date(item.month + '-02').toLocaleString('default', { month: 'short' }));
                const scores = data.map(item => item.averageScore);

                setChartData({ labels, data: scores });
            } catch (error) {
                console.error("Failed to fetch performance trends:", error);
            }
        };
        fetchChartData();
    }, []);

    useEffect(() => {
        if (chartRef.current && chartData.labels.length > 0) {
            const ctx = chartRef.current.getContext('2d');
            const myChart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: chartData.labels,
                    datasets: [{
                        label: 'Avg. Performance Score',
                        data: chartData.data,
                        backgroundColor: 'rgba(79, 70, 229, 0.6)',
                        borderColor: 'rgba(79, 70, 229, 1)',
                        borderWidth: 1,
                        borderRadius: 5,
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: { y: { beginAtZero: true, max: 5 } },
                    plugins: { legend: { display: false } },
                }
            });
            return () => myChart.destroy();
        }
    }, [chartData]);

    return (
        <div className="chart-container">
            <h3>Performance Trends</h3>
            <div className="chart-wrapper">
                <canvas ref={chartRef}></canvas>
            </div>
        </div>
    );
};

export default PerformanceChart;
