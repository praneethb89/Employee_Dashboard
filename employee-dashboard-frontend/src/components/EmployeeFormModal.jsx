import { useState, useEffect } from 'react';

// A wrapper component for the modal background and basic functionality
const Modal = ({ isOpen, onClose, children }) => {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                {children}
            </div>
        </div>
    );
};


const EmployeeFormModal = ({ isOpen, onClose, onSave, employee, employees }) => {
    const [formData, setFormData] = useState({});

    useEffect(() => {
        // When the modal opens, populate the form with the employee's data.
        // We provide default empty values to prevent errors if a field is null.
        if (employee) {
            setFormData({
                ...employee,
                department: employee.department || { id: 1 },
                manager: employee.manager || { id: null },
            });
        }
    }, [isOpen, employee]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleObjectChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: { id: value ? parseInt(value) : null } }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <div className="modal-header">
                <h2>Edit Employee Details</h2>
            </div>
            <form onSubmit={handleSubmit}>
                <div className="modal-body">
                    <div className="form-section-header">
                        <h3>Personal & Account Details</h3>
                    </div>
                    <div className="form-grid-three-col">
                        <div className="form-group">
                            <label>Full Name</label>
                            <input type="text" name="name" value={formData.name || ''} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input type="email" name="email" value={formData.email || ''} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Username</label>
                            <input type="text" name="username" value={formData.username || ''} onChange={handleChange} required />
                        </div>
                         <div className="form-group">
                            <label>New Password</label>
                            <input type="password" name="password" onChange={handleChange} placeholder="Leave blank to keep current" />
                        </div>
                        <div className="form-group">
                            <label>Contact Number</label>
                            <input type="tel" name="contactNumber" value={formData.contactNumber || ''} onChange={handleChange} />
                        </div>
                         <div className="form-group">
                            <label>Profile Photo URL</label>
                            <input type="text" name="profilePhotoUrl" value={formData.profilePhotoUrl || ''} onChange={handleChange} />
                        </div>
                    </div>
                     <div className="form-group">
                        <label>Address</label>
                        <textarea name="address" value={formData.address || ''} onChange={handleChange} rows="2"></textarea>
                    </div>

                    <div className="form-section-header">
                        <h3>Employment Details</h3>
                    </div>
                    <div className="form-grid-three-col">
                        <div className="form-group">
                            <label>Role/Job Title</label>
                            <input type="text" name="role" value={formData.role || ''} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Department</label>
                            <select name="department" value={formData.department?.id || 1} onChange={handleObjectChange}>
                                <option value="1">Technology</option>
                                <option value="2">Design</option>
                                <option value="3">Management</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Manager/Supervisor</label>
                            <select name="manager" value={formData.manager?.id || ''} onChange={handleObjectChange}>
                                <option value="">None</option>
                                {employees.map(emp => (
                                    // Prevent an employee from being their own manager
                                    employee && emp.id !== employee.id && (
                                        <option key={emp.id} value={emp.id}>{emp.name}</option>
                                    )
                                ))}
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Joining Date</label>
                            <input type="date" name="joinDate" value={formData.joinDate || ''} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Employment Status</label>
                            <select name="status" value={formData.status || 'ACTIVE'} onChange={handleChange}>
                                <option value="ACTIVE">Active</option>
                                <option value="ON_LEAVE">On Leave</option>
                                <option value="RESIGNED">Resigned</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="modal-footer">
                    <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
                    <button type="submit" className="btn-primary">Update Employee</button>
                </div>
            </form>
        </Modal>
    );
};

export default EmployeeFormModal;
