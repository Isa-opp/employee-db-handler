import { Pencil, Trash2, ArrowUp, ArrowDown } from 'lucide-react';
import { deleteEmployee } from '../api/employeeApi';

function getInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(' ');
  return parts.length > 1
    ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    : parts[0].slice(0, 2).toUpperCase();
}

function SortableHeader({ label, field, sortBy, order, onSort, align = 'left' }) {
  const isActive = sortBy === field;
  return (
    <th
      onClick={() => onSort(field)}
      className={align === 'right' ? 'align-right sortable' : 'sortable'}
    >
      <span className="sort-label">
        {label}
        {isActive && (order === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />)}
      </span>
    </th>
  );
}

function EmployeeTable({ employees, onEdit, onDeleted, sortBy, order, onSort }) {
  const handleDelete = async (id) => {
    const confirmed = window.confirm('Are you sure you want to delete this employee?');
    if (!confirmed) return;
    try {
      await deleteEmployee(id);
      onDeleted();
    } catch (err) {
      alert('Failed to delete employee');
    }
  };

  if (employees.length === 0) {
    return <p className="empty-state">No employees found.</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="employee-table">
        <thead>
          <tr>
            <SortableHeader label="Employee" field="name" sortBy={sortBy} order={order} onSort={onSort} />
            <th>Code</th>
            <SortableHeader label="Department" field="department" sortBy={sortBy} order={order} onSort={onSort} />
            <th>Designation</th>
            <SortableHeader label="Salary" field="salary" sortBy={sortBy} order={order} onSort={onSort} align="right" />
            <th></th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id}>
              <td>
                <div className="employee-cell">
                  <div className="avatar">{getInitials(emp.name)}</div>
                  <div>
                    <div className="employee-name">{emp.name}</div>
                    <div className="employee-email">{emp.email}</div>
                  </div>
                </div>
              </td>
              <td className="mono">{emp.employeeCode}</td>
              <td>{emp.department && <span className="badge">{emp.department}</span>}</td>
              <td className="muted">{emp.designation}</td>
              <td className="align-right">
                {emp.salary ? `$${Number(emp.salary).toLocaleString()}` : '-'}
              </td>
              <td className="align-right actions-cell">
                <button className="icon-btn" onClick={() => onEdit(emp)} aria-label="Edit">
                  <Pencil size={14} />
                </button>
                <button className="icon-btn" onClick={() => handleDelete(emp._id)} aria-label="Delete">
                  <Trash2 size={14} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeTable;