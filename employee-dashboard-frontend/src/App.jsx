import { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './pages/DashboardView';
import EmployeeListView from './pages/EmployeeListView';
import AddEmployeePage from './pages/AddEmployeePage';
import EmployeeDetailPage from './pages/EmployeeDetailPage';
import EmployeeFormModal from './components/EmployeeFormModal';
import ConfirmModal from './components/ConfirmModal';
import { FileText, Sliders, Loader2 } from 'lucide-react';

const API_URL = 'http://localhost:8080/api';

// --- Custom Hook for Debouncing ---
function useDebounce(value, delay) {
    const [debouncedValue, setDebouncedValue] = useState(value);
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);
        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);
    return debouncedValue;
}


const LoadingSpinner = () => ( <div className="loading-spinner"><Loader2 className="spinner-icon" /><p>Loading Data...</p></div> );
const ReportsPage = () => ( <div className="placeholder-view"><FileText size={48} className="placeholder-icon" /><h2>Reports & Analytics</h2><p>This section will feature detailed reports on employee performance, department productivity, and other key metrics.</p></div> );
const SettingsPage = () => ( <div className="placeholder-view"><Sliders size={48} className="placeholder-icon" /><h2>Application Settings</h2><p>This section will allow administrators to configure application settings.</p></div> );

function App() {
    const [currentView, setCurrentView] = useState('Dashboard');
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [employees, setEmployees] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEmployee, setEditingEmployee] = useState(null);
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [employeeToDelete, setEmployeeToDelete] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    const [theme, setTheme] = useState('light');
    
    // Use the debounced search term for the API call
    const debouncedSearchTerm = useDebounce(searchTerm, 500); // 500ms delay

    useEffect(() => {
        document.body.className = theme;
    }, [theme]);

    const fetchEmployees = useCallback(async () => {
        setIsLoading(true);
        const params = new URLSearchParams();
        // Use the debounced term for the API call
        if (debouncedSearchTerm) params.append('search', debouncedSearchTerm);
        if (filterStatus) params.append('status', filterStatus);
        const url = `${API_URL}/employees?${params.toString()}`;
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error('Network response was not ok');
            const data = await response.json();
            setEmployees(data.content || []);
        } catch (error) {
            console.error("Failed to fetch employees:", error);
            setEmployees([]);
        } finally {
            setIsLoading(false);
        }
    }, [debouncedSearchTerm, filterStatus]); // Depend on the debounced term

    useEffect(() => {
        fetchEmployees();
    }, [fetchEmployees]);

    const handleSaveEmployee = async (employeeData) => {
        if (employeeData.manager && !employeeData.manager.id) {
            employeeData.manager = null;
        }
        if (employeeData.id && (employeeData.password === '' || employeeData.password === null)) {
            delete employeeData.password;
        }
        const isEditing = !!employeeData.id;
        const url = isEditing ? `${API_URL}/employees/${employeeData.id}` : `${API_URL}/employees`;
        const method = isEditing ? 'PUT' : 'POST';
        try {
            await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(employeeData) });
            fetchEmployees();
            setCurrentView('Employees');
        } catch (error) {
            console.error("Failed to save employee:", error);
        } finally {
            setIsModalOpen(false);
        }
    };

    const confirmDelete = async () => {
        if (!employeeToDelete) return;
        try {
            await fetch(`${API_URL}/employees/${employeeToDelete}`, { method: 'DELETE' });
            fetchEmployees();
        } catch (error) {
            console.error("Failed to delete employee:", error);
        } finally {
            setIsConfirmOpen(false);
            setEmployeeToDelete(null);
        }
    };

    const handleAddEmployeeClick = () => { setSelectedEmployee(null); setCurrentView('Add Employee'); };
    const handleEditEmployee = (employee) => { setEditingEmployee(employee); setIsModalOpen(true); };
    const handleDeleteEmployee = (id) => { setEmployeeToDelete(id); setIsConfirmOpen(true); };
    const handleSelectEmployee = (employee) => { setSelectedEmployee(employee); setCurrentView('Employee Detail'); };
    const handleBackToList = () => { setSelectedEmployee(null); setCurrentView('Employees'); };

    const renderView = () => {
        if (isLoading && !selectedEmployee) return <LoadingSpinner />;
        if (currentView === 'Employee Detail' && selectedEmployee) {
            return <EmployeeDetailPage employee={selectedEmployee} onBack={handleBackToList} />;
        }
        switch (currentView) {
            case 'Dashboard': return <DashboardView employees={employees} />;
            case 'Employees': return <EmployeeListView employees={employees} onEditEmployee={handleEditEmployee} onDeleteEmployee={handleDeleteEmployee} onSelectEmployee={handleSelectEmployee} />;
            case 'Add Employee': return <AddEmployeePage onSave={handleSaveEmployee} onCancel={() => setCurrentView('Employees')} employees={employees} />;
            case 'Reports': return <ReportsPage />;
            case 'Settings': return <SettingsPage />;
            default: return <DashboardView employees={employees} />;
        }
    };

    return (
        <div className="app-layout">
            <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
            <main className="main-content">
                <Header
                    title={selectedEmployee ? `Profile: ${selectedEmployee.name}` : currentView}
                    onAddEmployee={handleAddEmployeeClick}
                    onSearch={setSearchTerm} // The Header updates the search term instantly
                    onFilterChange={setFilterStatus}
                    theme={theme}
                    setTheme={setTheme}
                    employees={employees}
                />
                {renderView()}
            </main>
            <EmployeeFormModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                onSave={handleSaveEmployee} 
                employee={editingEmployee}
                employees={employees}
            />
            <ConfirmModal isOpen={isConfirmOpen} onClose={() => setIsConfirmOpen(false)} onConfirm={confirmDelete} title="Delete Employee" message="Are you sure? This action cannot be undone." />
        </div>
    );
}

export default App;
