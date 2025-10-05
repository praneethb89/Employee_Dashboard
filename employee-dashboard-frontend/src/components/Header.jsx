import { useState, useEffect } from 'react';
import { Search, Plus, Sun, Moon } from 'lucide-react';

const Header = ({ title, onAddEmployee, onSearch, onFilterChange, theme, setTheme, employees }) => {
    const [localSearchTerm, setLocalSearchTerm] = useState('');
    const [recommendations, setRecommendations] = useState([]);

    useEffect(() => {
        if (localSearchTerm) {
            const filtered = employees.filter(emp =>
                emp.name.toLowerCase().includes(localSearchTerm.toLowerCase())
            );
            setRecommendations(filtered);
        } else {
            setRecommendations([]);
        }
    }, [localSearchTerm, employees]);

    const handleSearchChange = (e) => {
        setLocalSearchTerm(e.target.value);
        onSearch(e.target.value);
    };
    
    const handleRecommendationClick = (employee) => {
        setLocalSearchTerm(employee.name);
        onSearch(employee.name);
        setRecommendations([]);
    };

    return (
        <header className="header">
            <h1>{title}</h1>
            <div className="header-actions">
                <div className="search-container">
                    <div className="search-box">
                        <Search className="icon" size={20} />
                        <input
                            type="text"
                            placeholder="Search by name..."
                            value={localSearchTerm}
                            onChange={handleSearchChange}
                            onBlur={() => setTimeout(() => setRecommendations([]), 200)} // Hide on blur
                        />
                    </div>
                    {recommendations.length > 0 && (
                        <ul className="search-recommendations">
                            {recommendations.map(emp => (
                                <li key={emp.id} onClick={() => handleRecommendationClick(emp)}>
                                    {emp.name}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <div className="filter-container">
                    <select className="filter-select" onChange={(e) => onFilterChange(e.target.value)}>
                        <option value="">All Statuses</option>
                        <option value="ACTIVE">Active</option>
                        <option value="ON_LEAVE">On Leave</option>
                        <option value="RESIGNED">Resigned</option>
                    </select>
                </div>

                <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} className="theme-toggle">
                    {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                </button>

                <button onClick={onAddEmployee} className="add-button">
                    <Plus className="icon" size={20} />
                    Add Employee
                </button>
            </div>
        </header>
    );
};

export default Header;
