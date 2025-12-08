import React, { useState } from 'react';
import '../styles/global.css';

const BookingForm = ({ user, lounges, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        user_id: user?.id || '',
        lounge_id: '',
        start_time: '',
        end_time: '',
        purpose: ''
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

        // Clear error when user starts typing
        if (errors[e.target.name]) {
            setErrors({
                ...errors,
                [e.target.name]: ''
            });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Simple validation
        const newErrors = {};
        if (!formData.lounge_id) newErrors.lounge_id = 'Please select a lounge';
        if (!formData.start_time) newErrors.start_time = 'Please select a start time';
        if (!formData.end_time) newErrors.end_time = 'Please select an end time';
        if (formData.start_time && formData.end_time && new Date(formData.start_time) >= new Date(formData.end_time)) {
            newErrors.end_time = 'End time must be after start time';
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        onSubmit(formData);
    };

    return (
        <div className="modal-overlay" style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000
        }}>
            <div className="card" style={{
                width: '100%',
                maxWidth: '500px',
                maxHeight: '90vh',
                overflowY: 'auto'
            }}>
                <h3 className="card-title">Create New Booking</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Lounge:</label>
                        <select
                            name="lounge_id"
                            value={formData.lounge_id}
                            onChange={handleChange}
                            className="form-select"
                        >
                            <option value="">Select a lounge</option>
                            {lounges.map(lounge => (
                                <option key={lounge.id} value={lounge.id}>
                                    {lounge.name}
                                </option>
                            ))}
                        </select>
                        {errors.lounge_id && <div className="text-danger mt-1">{errors.lounge_id}</div>}
                    </div>

                    <div className="form-group">
                        <label className="form-label">Start Time:</label>
                        <input
                            type="datetime-local"
                            name="start_time"
                            value={formData.start_time}
                            onChange={handleChange}
                            className="form-control"
                        />
                        {errors.start_time && <div className="text-danger mt-1">{errors.start_time}</div>}
                    </div>

                    <div className="form-group">
                        <label className="form-label">End Time:</label>
                        <input
                            type="datetime-local"
                            name="end_time"
                            value={formData.end_time}
                            onChange={handleChange}
                            className="form-control"
                        />
                        {errors.end_time && <div className="text-danger mt-1">{errors.end_time}</div>}
                    </div>

                    <div className="form-group">
                        <label className="form-label">Purpose:</label>
                        <textarea
                            name="purpose"
                            value={formData.purpose}
                            onChange={handleChange}
                            className="form-textarea"
                            placeholder="Briefly describe the purpose of your booking"
                        />
                    </div>

                    <div className="d-flex justify-content-between gap-2">
                        <button
                            type="button"
                            onClick={onCancel}
                            className="btn btn-secondary"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="btn btn-primary"
                        >
                            Create Booking
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BookingForm;