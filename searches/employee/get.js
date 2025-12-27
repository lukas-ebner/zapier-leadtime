'use strict';

const api = require('../../lib/api');

/**
 * Gets a single employee by ID from Leadtime
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, `/employees/${bundle.inputData.employeeId}`);

  // Zapier search expects an array, even for single results
  return [response];
};

module.exports = {
  key: 'employee_get',
  noun: 'Employee',
  
  display: {
    label: 'Get Employee',
    description: 'Gets a single employee by ID from Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'employeeId',
        label: 'Employee',
        type: 'string',
        required: true,
        dynamic: 'employee_list.id.name',
        helpText: 'Select or enter the employee ID',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      position: 'Developer',
      phone: '+49123456789',
    },

    outputFields: [
      { key: 'id', label: 'Employee ID', type: 'string' },
      { key: 'firstName', label: 'First Name', type: 'string' },
      { key: 'lastName', label: 'Last Name', type: 'string' },
      { key: 'email', label: 'Email', type: 'string' },
      { key: 'position', label: 'Position', type: 'string' },
      { key: 'phone', label: 'Phone', type: 'string' },
    ],
  },
};

