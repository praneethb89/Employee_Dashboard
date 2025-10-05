import { FilePenLine, Trash2, UserX } from 'lucide-react';

const EmployeeListView = ({ employees, onEditEmployee, onDeleteEmployee, onSelectEmployee }) => {
    const StatusPill = ({ status }) => (
        <span className={`status-pill ${status}`}>
            {status.replace('_', ' ')}
        </span>
    );

    if (!employees || employees.length === 0) {
        return (
            <div className="placeholder-view">
                <UserX size={48} className="placeholder-icon" />
                <h2>No Employees Found</h2>
                <p>There are no employees matching your current search or filter criteria. Try adding a new employee!</p>
            </div>
        );
    }

    return (
        <div className="table-container">
            <table className="employee-table">
                <thead>
                    <tr>
                        <th>Employee</th>
                        <th>Role</th>
                        <th>Department</th>
                        <th>Status</th>
                        <th>Join Date</th>
                        <th style={{ textAlign: 'center' }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map(emp => (
                        <tr key={emp.id}>
                            <td>
                                <div className="employee-info">
                                    <img src={emp.profilePhotoUrl || `https://placehold.co/100x100/4f46e5/white?text=${emp.name.charAt(0)}`} alt={emp.name} />
                                    <div>
                                        {/* This makes the name a clickable link */}
                                        <a href="#" onClick={() => onSelectEmployee(emp)} className="name-link">{emp.name}</a>
                                        <div className="email">{emp.email}</div>
                                    </div>
                                </div>
                            </td>
                            <td>{emp.role}</td>
                            <td>{emp.department?.name || 'N/A'}</td>
                            <td><StatusPill status={emp.status} /></td>
                            <td>{emp.joinDate}</td>
                            <td>
                                <div className="action-buttons">
                                    <button onClick={() => onEditEmployee(emp)} className="edit-btn" aria-label="Edit"><FilePenLine size={18} /></button>
                                    <button onClick={() => onDeleteEmployee(emp.id)} className="delete-btn" aria-label="Delete"><Trash2 size={18} /></button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default EmployeeListView;
