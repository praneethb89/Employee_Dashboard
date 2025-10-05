import { useEffect, useRef, useState } from 'react';
import { Chart } from 'chart.js/auto';

const API_URL = 'http://localhost:8080/api';

const DepartmentChart = () => {
    const chartRef = useRef(null);
    const [chartData, setChartData] = useState({ labels: [], data: [] });

    useEffect(() => {
        const fetchChartData = async () => {
            try {
                const response = await fetch(`${API_URL}/dashboard/department-breakdown`);
                const data = await response.json();

                const labels = data.map(item => item.departmentName);
                const counts = data.map(item => item.employeeCount);

                setChartData({ labels, data: counts });
            } catch (error) {
                console.error("Failed to fetch department breakdown:", error);
            }
        };
        fetchChartData();
    }, []);

    useEffect(() => {
        if (chartRef.current && chartData.labels.length > 0) {
            const ctx = chartRef.current.getContext('2d');
            const myChart = new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: chartData.labels,
                    datasets: [{
                        label: 'Department Breakdown',
                        data: chartData.data,
                        backgroundColor: ['rgba(79, 70, 229, 0.7)', 'rgba(245, 158, 11, 0.7)', 'rgba(16, 185, 129, 0.7)'],
                        borderColor: '#fff',
                        borderWidth: 2,
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '70%',
                    plugins: {
                        legend: { position: 'bottom', labels: { padding: 20, boxWidth: 12, font: { size: 14 } } }
                    },
                }
            });
            return () => myChart.destroy();
        }
    }, [chartData]);

    return (
        <div className="chart-container">
            <h3>Department Breakdown</h3>
            <div className="chart-wrapper" style={{ height: 'calc(100% - 40px)' }}>
                <canvas ref={chartRef}></canvas>
            </div>
        </div>
    );
};

export default DepartmentChart;
