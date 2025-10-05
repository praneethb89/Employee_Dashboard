import { Users, CheckCircle, PauseCircle, Star } from 'lucide-react';

// A map to dynamically select the correct icon component
const iconMap = {
    Users,
    CheckCircle,
    PauseCircle,
    Star,
};

const SummaryCard = ({ title, value, icon, color }) => {
    const Icon = iconMap[icon];
    return (
        <div className="summary-card">
            <div className={`icon-wrapper ${color}`}>
                <Icon size={28} />
            </div>
            <div className="card-content">
                <p className="card-title">{title}</p>
                <p className="card-value">{value}</p>
            </div>
        </div>
    );
};

export default SummaryCard;
