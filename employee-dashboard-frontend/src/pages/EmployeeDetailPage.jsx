import { useState, useEffect } from 'react';
import { User, Briefcase, Star, Plus, Trash2, Edit, Loader2 } from 'lucide-react';

const API_URL = 'http://localhost:8080/api';

// --- Reusable Card Components ---
const TaskCard = ({ task, onDelete }) => {
    const statusStyles = {
        TO_DO: 'bg-yellow-100 text-yellow-800 border-yellow-300',
        IN_PROGRESS: 'bg-blue-100 text-blue-800 border-blue-300',
        COMPLETED: 'bg-green-100 text-green-800 border-green-300',
        ON_HOLD: 'bg-gray-100 text-gray-800 border-gray-300',
    };
    return (
        <div className="task-card">
            <div className="task-card-header">
                <span className={`task-status ${statusStyles[task.status]}`}>{task.status.replace('_', ' ')}</span>
                <button onClick={() => onDelete(task.id)} className="delete-task-btn"><Trash2 size={16} /></button>
            </div>
            <h4 className="task-name">{task.taskName}</h4>
            <p className="task-description">{task.description}</p>
            <p className="task-due-date">Due: {task.dueDate}</p>
        </div>
    );
};

const PerformanceCard = ({ review }) => (
    <div className="performance-card">
        <div className="performance-score">{review.score.toFixed(1)}</div>
        <div className="performance-details">
            <p className="performance-month">Review for: {new Date(review.month).toLocaleString('default', { month: 'long', year: 'numeric' })}</p>
            <p className="performance-remarks">"{review.remarks}"</p>
        </div>
    </div>
);

// --- Reusable Form Components ---
const AddTaskForm = ({ employeeId, onTaskAdded }) => {
    const [taskName, setTaskName] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newTask = { taskName, description, dueDate, status: 'TO_DO', employee: { id: employeeId } };
        try {
            await fetch(`${API_URL}/tasks`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newTask)
            });
            onTaskAdded(); // Refresh the list
            setTaskName(''); setDescription(''); setDueDate(''); // Reset form
        } catch (error) {
            console.error("Failed to add task:", error);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="detail-form">
            <h3>Add New Task</h3>
            <div className="form-grid-three-col">
                <div className="form-group">
                    <label>Task Name</label>
                    <input type="text" value={taskName} onChange={e => setTaskName(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label>Description</label>
                    <input type="text" value={description} onChange={e => setDescription(e.target.value)} />
                </div>
                <div className="form-group">
                    <label>Due Date</label>
                    <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} required />
                </div>
            </div>
            <div className="form-actions">
                <button type="submit" className="btn-primary"><Plus size={16} /> Add Task</button>
            </div>
        </form>
    );
};

const AddPerformanceForm = ({ employeeId, onReviewAdded }) => {
    const [score, setScore] = useState(4.0);
    const [remarks, setRemarks] = useState('');
    const [month, setMonth] = useState(new Date().toISOString().slice(0, 7)); // YYYY-MM

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newReview = { score, remarks, month: `${month}-01`, employee: { id: employeeId } };
        try {
            await fetch(`${API_URL}/performance`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newReview)
            });
            onReviewAdded();
            setScore(4.0); setRemarks('');
        } catch (error) {
            console.error("Failed to add performance review:", error);
        }
    };
    
    return (
         <form onSubmit={handleSubmit} className="detail-form">
            <h3>Add Performance Review</h3>
            <div className="form-grid-three-col">
                 <div className="form-group">
                    <label>Review Month</label>
                    <input type="month" value={month} onChange={e => setMonth(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label>Score ({score.toFixed(1)})</label>
                    <input type="range" min="1" max="5" step="0.1" value={score} onChange={e => setScore(parseFloat(e.target.value))} />
                </div>
                 <div className="form-group">
                    <label>Remarks / Feedback</label>
                    <input type="text" value={remarks} onChange={e => setRemarks(e.target.value)} required />
                </div>
            </div>
            <div className="form-actions">
                <button type="submit" className="btn-primary"><Plus size={16} /> Add Review</button>
            </div>
        </form>
    );
};


const EmployeeDetailPage = ({ employee, onBack }) => {
    const [tasks, setTasks] = useState([]);
    const [performance, setPerformance] = useState([]);
    const [isLoading, setIsLoading] = useState(true); // Add a specific loading state for this page

    const fetchData = async () => {
        if (!employee) return;
        setIsLoading(true);
        console.log(`Fetching details for employee ID: ${employee.id}`);
        try {
            // Fetch tasks and performance reviews in parallel for better performance
            const [taskRes, perfRes] = await Promise.all([
                fetch(`${API_URL}/employees/${employee.id}/tasks`),
                fetch(`${API_URL}/performance?employeeId=${employee.id}`)
            ]);

            const taskData = await taskRes.json();
            const perfData = await perfRes.json();
            
            console.log("Tasks fetched:", taskData);
            console.log("Performance fetched:", perfData);

            setTasks(taskData || []);
            setPerformance(perfData || []);

        } catch (error) {
            console.error("Failed to fetch employee details:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [employee]);
    
    const handleDeleteTask = async (taskId) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                await fetch(`${API_URL}/tasks/${taskId}`, { method: 'DELETE' });
                fetchData(); // Refresh list
            } catch (error) {
                console.error("Failed to delete task:", error);
            }
        }
    };

    if (!employee) return <div>Loading...</div>;

    return (
        <div className="detail-page-container">
            <button onClick={onBack} className="back-button">← Back to Employee List</button>

            {/* --- Employee Profile Header --- */}
            <div className="profile-header">
                <img src={employee.profilePhotoUrl || `https://placehold.co/100x100/4f46e5/white?text=${employee.name.charAt(0)}`} alt={employee.name} />
                <div className="profile-info">
                    <h1>{employee.name}</h1>
                    <p>{employee.role} • {employee.department?.name}</p>
                    <p className="email">{employee.email}</p>
                </div>
            </div>

            {isLoading ? (
                <div className="loading-spinner"><Loader2 className="spinner-icon" /></div>
            ) : (
                <>
                    {/* --- Tasks Section --- */}
                    <div className="detail-section">
                        <h2 className="section-title"><Briefcase size={24} /> Assigned Tasks</h2>
                        <div className="task-grid">
                            {tasks.length > 0 ? tasks.map(task => <TaskCard key={task.id} task={task} onDelete={handleDeleteTask} />) : <p>No tasks assigned.</p>}
                        </div>
                        <AddTaskForm employeeId={employee.id} onTaskAdded={fetchData} />
                    </div>

                    {/* --- Performance Section --- */}
                    <div className="detail-section">
                        <h2 className="section-title"><Star size={24} /> Performance History</h2>
                        <div className="performance-list">
                            {performance.length > 0 ? performance.map(review => <PerformanceCard key={review.id} review={review} />) : <p>No performance reviews found.</p>}
                        </div>
                        <AddPerformanceForm employeeId={employee.id} onReviewAdded={fetchData} />
                    </div>
                </>
            )}
        </div>
    );
};

export default EmployeeDetailPage;
