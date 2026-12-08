const Employee = require('../models/Employee');

// @desc    Add or Update an employee (upsert)
// @route   POST /api/employees/save
const saveEmployee = async (req, res, next) => {
  try {
    const { _id, ...data } = req.body;

    let employee;

    if (_id) {
      employee = await Employee.findByIdAndUpdate(_id, data, {
        new: true,
        runValidators: true,
      });

      if (!employee) {
        return res.status(404).json({ message: 'Employee not found' });
      }
    } else {
      employee = await Employee.create(data);
    }

    res.status(200).json(employee);
  } catch (error) {
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];
      return res.status(400).json({ message: `${field} already exists` });
    }
    next(error);
  }
};

// @desc    Get all employees (paginated + searchable + sortable)
// @route   GET /api/employees
const getEmployees = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 50,
      search = '',
      department,
      sortBy = 'employeeCode',
      order = 'asc',
    } = req.query;

    const filter = {};
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { employeeCode: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }
    if (department) {
      filter.department = department;
    }

    const allowedSortFields = ['name', 'employeeCode', 'department', 'salary', 'createdAt'];
    const sortField = allowedSortFields.includes(sortBy) ? sortBy : 'employeeCode';
    const sortOrder = order === 'desc' ? -1 : 1;

    const employees = await Employee.find(filter)
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit))
      .sort({ [sortField]: sortOrder });

    const total = await Employee.countDocuments(filter);

    res.status(200).json({
      employees,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single employee by ID (used to pre-fill edit form)
// @route   GET /api/employees/:id
const getEmployeeById = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.status(200).json(employee);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete an employee
// @route   DELETE /api/employees/:id
const deleteEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

// @desc    Get list of distinct departments (for filter dropdown)
// @route   GET /api/employees/departments/list
const getDepartments = async (req, res, next) => {
  try {
    const departments = await Employee.distinct('department');
    res.status(200).json(departments.filter(Boolean).sort());
  } catch (error) {
    next(error);
  }
};

module.exports = {
  saveEmployee,
  getEmployees,
  getEmployeeById,
  deleteEmployee,
  getDepartments,
};