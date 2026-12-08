const express = require('express');
const router = express.Router();
const {
  saveEmployee,
  getEmployees,
  getEmployeeById,
  deleteEmployee,
  getDepartments,
} = require('../controllers/employeeController');

router.post('/save', saveEmployee);
router.get('/departments/list', getDepartments);
router.get('/', getEmployees);
router.get('/:id', getEmployeeById);
router.delete('/:id', deleteEmployee);

module.exports = router;