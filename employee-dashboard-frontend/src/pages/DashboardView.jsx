import SummaryCard from '../components/SummaryCard';
import PerformanceChart from '../components/PerformanceChart';
import DepartmentChart from '../components/DepartmentChart';

const DashboardView = ({ employees }) => {
    const activeEmployees = employees.filter(e => e.status === 'ACTIVE').length;
    const onLeave = employees.filter(e => e.status === 'ON_LEAVE').length;
    const avgScore = employees.length > 0 ? (employees.reduce((acc, e) => acc + (e.performanceScore || 4), 0) / employees.length).toFixed(1) : 0;

    return (
        <div className="dashboard-grid">
            <div className="summary-card-grid">
                <SummaryCard title="Total Employees" value={employees.length} icon="Users" color="indigo" />
                <SummaryCard title="Active Employees" value={activeEmployees} icon="CheckCircle" color="green" />
                <SummaryCard title="Employees on Leave" value={onLeave} icon="PauseCircle" color="yellow" />
                <SummaryCard title="Avg. Performance" value={avgScore} icon="Star" color="blue" />
            </div>
            <div className="charts-grid">
                <PerformanceChart />
                <DepartmentChart />
            </div>
        </div>
    );
};

export default DashboardView;
