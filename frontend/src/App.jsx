import { useState, useEffect } from 'react';
import { getEmployees, getDepartments } from './api/employeeApi';
import EmployeeForm from './components/EmployeeForm';
import EmployeeTable from './components/EmployeeTable';
import Pagination from './components/Pagination';
import './App.css';

function App() {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [department, setDepartment] = useState('');
  const [departments, setDepartments] = useState([]);
  const [sortBy, setSortBy] = useState('employeeCode');
  const [order, setOrder] = useState('asc');

  const fetchEmployees = async (overrides = {}) => {
    setLoading(true);
    setError('');
    try {
      const params = {
        search,
        page,
        limit: 50,
        department: department || undefined,
        sortBy,
        order,
        ...overrides,
      };
      const data = await getEmployees(params);
      setEmployees(data.employees);
      setTotalPages(data.totalPages);
    } catch (err) {
      setError('Failed to load employees');
    } finally {
      setLoading(false);
    }
  };

  // Load departments once on mount
  useEffect(() => {
    getDepartments().then(setDepartments).catch(() => {});
  }, []);

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Debounced search — resets to page 1
  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1);
      fetchEmployees({ search, page: 1 });
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  // Refetch on page, department, or sort change
  useEffect(() => {
    fetchEmployees({ page, department: department || undefined, sortBy, order });
  }, [page, department, sortBy, order]);

  const handleSaved = () => {
    setEditingEmployee(null);
    fetchEmployees();
  };

  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancel = () => setEditingEmployee(null);

  const handleDeleted = () => fetchEmployees();

  const handlePageChange = (newPage) => setPage(newPage);

  const handleDepartmentChange = (e) => {
    setDepartment(e.target.value);
    setPage(1);
  };

  // Called when a sortable column header is clicked
  const handleSort = (field) => {
    if (sortBy === field) {
      setOrder(order === 'asc' ? 'desc' : 'asc'); // toggle direction
    } else {
      setSortBy(field);
      setOrder('asc');
    }
    setPage(1);
  };

  return (
    <div className="App">
      <h1>Employee Database Handler</h1>

      <EmployeeForm
        editingEmployee={editingEmployee}
        onSaved={handleSaved}
        onCancel={handleCancel}
      />

      <hr />

      <div className="table-header-row">
        <div className="title-group">
          <p>Employees</p>
          <p>{employees.length > 0 ? `Page ${page} of ${totalPages}` : ''}</p>
        </div>
      </div>

      <div className="filters-row">
        <input
          type="text"
          placeholder="Search employees"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-bar"
        />
        <select value={department} onChange={handleDepartmentChange} className="department-select">
          <option value="">All departments</option>
          {departments.map((dep) => (
            <option key={dep} value={dep}>{dep}</option>
          ))}
        </select>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error-text">{error}</p>}
      {!loading && !error && (
        <>
          <EmployeeTable
            employees={employees}
            onEdit={handleEdit}
            onDeleted={handleDeleted}
            sortBy={sortBy}
            order={order}
            onSort={handleSort}
          />
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
}

export default App;