'use strict';

const perform = async (z, bundle) => {
  const params = {
    page: 1,
    pageSize: 100,
  };

  if (bundle.inputData.projectId) {
    params.projectId = bundle.inputData.projectId;
  }

  const response = await z.request({
    url: 'https://leadtime.app/api/public/potential-invoices',
    params,
  });

  const items = response.data.items || response.data || [];
  return items;
};

module.exports = {
  key: 'potential_invoice_find',
  noun: 'Potential Invoice',
  display: {
    label: 'Find Potential Invoices',
    description: 'Finds unbilled time/products that can be invoiced.',
  },
  operation: {
    inputFields: [
      {
        key: 'projectId',
        label: 'Project',
        type: 'string',
        required: false,
        dynamic: 'project_list.id.name',
        helpText: 'Filter by project',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      projectId: '456',
      projectName: 'Sample Project',
      totalNet: 5000,
      unbilledHours: 33.5,
    },
  },
};

