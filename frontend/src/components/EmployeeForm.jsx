import { useState, useEffect } from 'react';
import { saveEmployee } from '../api/employeeApi';

function EmployeeForm({ editingEmployee, onSaved, onCancel }) {
  const emptyForm = {
    employeeCode: '',
    name: '',
    email: '',
    department: '',
    designation: '',
    salary: '',
  };

  const [formData, setFormData] = useState(emptyForm);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Whenever editingEmployee changes (user clicks "Edit" on a row), pre-fill the form
  useEffect(() => {
    setFormData(editingEmployee || emptyForm);
    setError('');
  }, [editingEmployee]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const saved = await saveEmployee(formData);
      onSaved(saved);           // tell parent (App.jsx) it's done, so it can refresh the table
      setFormData(emptyForm);   // reset form after successful save
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData(emptyForm);
    setError('');
    onCancel();
  };

  return (
    <form onSubmit={handleSubmit} className="employee-form">
      <h2>{formData._id ? 'Edit Employee' : 'Add Employee'}</h2>

      {error && <p className="error-text">{error}</p>}

      <input
        name="employeeCode"
        placeholder="Employee Code"
        value={formData.employeeCode}
        onChange={handleChange}
        required
      />
      <input
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <input
        name="department"
        placeholder="Department"
        value={formData.department}
        onChange={handleChange}
      />
      <input
        name="designation"
        placeholder="Designation"
        value={formData.designation}
        onChange={handleChange}
      />
      <input
        name="salary"
        type="number"
        placeholder="Salary"
        value={formData.salary}
        onChange={handleChange}
      />

      <div className="form-actions">
        <button type="submit" disabled={loading}>
          {loading ? 'Saving...' : formData._id ? 'Update Employee' : 'Add Employee'}
        </button>
        {formData._id && (
          <button type="button" onClick={handleCancel}>
            Cancel Edit
          </button>
        )}
      </div>
    </form>
  );
}

export default EmployeeForm;