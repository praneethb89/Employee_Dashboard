import { LayoutDashboard, Users, BarChart3, Settings } from 'lucide-react';

const Sidebar = ({ currentView, setCurrentView }) => {
    const navItems = [
        { name: 'Dashboard', icon: LayoutDashboard },
        { name: 'Employees', icon: Users },
        { name: 'Reports', icon: BarChart3 },
        { name: 'Settings', icon: Settings },
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-header" onClick={() => setCurrentView('Dashboard')}>
                <span>Empower</span><span className="brand-text">HR</span>
            </div>
            <nav className="sidebar-nav">
                <ul>
                    {navItems.map(item => {
                        const Icon = item.icon;
                        return (
                            <li key={item.name}>
                                <a
                                    href="#"
                                    onClick={() => setCurrentView(item.name)}
                                    className={currentView === item.name ? 'active' : ''}
                                >
                                    <Icon className="icon" size={20} />
                                    {item.name}
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </nav>
            <div className="sidebar-footer">
                <img src="https://placehold.co/40x40/4f46e5/white?text=A" alt="Admin" />
                <div className="user-info">
                    <p>Admin User</p>
                    <a href="#">Logout</a>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
