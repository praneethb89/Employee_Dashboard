import { AlertTriangle } from 'lucide-react';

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

const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message }) => {
    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <div className="confirm-modal-body">
                <div className="confirm-icon-wrapper">
                    <AlertTriangle className="confirm-icon" />
                </div>
                <div className="confirm-text-wrapper">
                    <h3>{title}</h3>
                    <p>{message}</p>
                </div>
            </div>
            <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={onClose}>
                    Cancel
                </button>
                <button type="button" className="btn-danger" onClick={onConfirm}>
                    Delete
                </button>
            </div>
        </Modal>
    );
};

export default ConfirmModal;
