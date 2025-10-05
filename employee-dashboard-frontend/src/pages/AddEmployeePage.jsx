import { useState } from 'react';

const AddEmployeePage = ({ onSave, onCancel, employees }) => {
    const getTodayString = () => new Date().toISOString().split('T')[0];

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        username: '',
        password: '',
        role: '',
        contactNumber: '',
        address: '',
        profilePhotoUrl: '',
        department: { id: 1 },
        manager: { id: null },
        status: 'ACTIVE',
        joinDate: getTodayString(),
    });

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
        <div className="form-page-container">
            <form onSubmit={handleSubmit} className="employee-form">
                <div className="form-section-header">
                    <h3>Personal Information</h3>
                </div>
                <div className="form-grid-three-col">
                    <div className="form-group">
                        <label>Full Name</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Email Address</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Contact Number</label>
                        <input type="tel" name="contactNumber" value={formData.contactNumber} onChange={handleChange} />
                    </div>
                </div>
                <div className="form-group">
                    <label>Address</label>
                    <textarea name="address" value={formData.address} onChange={handleChange} rows="3"></textarea>
                </div>

                <div className="form-section-header">
                    <h3>Account Details</h3>
                </div>
                <div className="form-grid-three-col">
                    <div className="form-group">
                        <label>Username</label>
                        <input type="text" name="username" value={formData.username} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" name="password" value={formData.password} onChange={handleChange} required />
                    </div>
                     <div className="form-group">
                        <label>Profile Photo URL</label>
                        <input type="text" name="profilePhotoUrl" value={formData.profilePhotoUrl} onChange={handleChange} />
                    </div>
                </div>

                <div className="form-section-header">
                    <h3>Employment Details</h3>
                </div>
                <div className="form-grid-three-col">
                    <div className="form-group">
                        <label>Role/Job Title</label>
                        <input type="text" name="role" value={formData.role} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Department</label>
                        <select name="department" value={formData.department.id} onChange={handleObjectChange}>
                            <option value="1">Technology</option>
                            <option value="2">Design</option>
                            <option value="3">Management</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Manager/Supervisor</label>
                        <select name="manager" value={formData.manager.id || ''} onChange={handleObjectChange}>
                            <option value="">None</option>
                            {employees.map(emp => (
                                <option key={emp.id} value={emp.id}>{emp.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Joining Date</label>
                        <input type="date" name="joinDate" value={formData.joinDate} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Employment Status</label>
                        <select name="status" value={formData.status} onChange={handleChange}>
                            <option value="ACTIVE">Active</option>
                            <option value="ON_LEAVE">On Leave</option>
                            <option value="RESIGNED">Resigned</option>
                        </select>
                    </div>
                </div>

                <div className="form-actions">
                    <button type="button" className="btn-secondary" onClick={onCancel}>Cancel</button>
                    <button type="submit" className="btn-primary">Save Employee</button>
                </div>
            </form>
        </div>
    );
};

export default AddEmployeePage;
