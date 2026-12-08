require('dotenv').config();
const mongoose = require('mongoose');
const { faker } = require('@faker-js/faker');
const Employee = require('./models/Employee');

const NUM_EMPLOYEES = 1000; // change this to however many you want

const departments = ['Engineering', 'IT', 'HR', 'Sales', 'Marketing', 'Finance', 'Operations'];
const designations = ['Software Engineer', 'Data Analyst', 'Product Manager', 'HR Executive', 'Sales Associate', 'Accountant', 'DevOps Engineer'];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    const employees = [];
    for (let i = 1; i <= NUM_EMPLOYEES; i++) {
      employees.push({
        employeeCode: `EMP${1000 + i}`,
        name: faker.person.fullName(),
        email: faker.internet.email().toLowerCase(),
        department: departments[Math.floor(Math.random() * departments.length)],
        designation: designations[Math.floor(Math.random() * designations.length)],
        salary: faker.number.int({ min: 25000, max: 150000 }),
        joiningDate: faker.date.past({ years: 5 }),
      });
    }

    await Employee.insertMany(employees);
    console.log(`${NUM_EMPLOYEES} fake employees inserted successfully.`);

    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error.message);
    process.exit(1);
  }
};

seedDatabase();