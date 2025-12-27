'use strict';

const authModule = require('./authentication');
const { addApiKeyToHeader } = require('./authentication');

// Task Actions
const taskCreate = require('./creates/task/create');
const taskUpdate = require('./creates/task/update');
const taskDelete = require('./creates/task/delete');

// Organization Actions
const organizationCreate = require('./creates/organization/create');
const organizationUpdate = require('./creates/organization/update');
const organizationDelete = require('./creates/organization/delete');

// Project Actions
const projectCreate = require('./creates/project/create');
const projectUpdate = require('./creates/project/update');
const projectDelete = require('./creates/project/delete');

// Time Booking Actions
const timeBookingCreate = require('./creates/time_booking/create');
const timeBookingUpdate = require('./creates/time_booking/update');
const timeBookingDelete = require('./creates/time_booking/delete');

// Invoice Actions
const invoiceCreate = require('./creates/invoice/create');
const invoiceUpdate = require('./creates/invoice/update');
const invoiceDelete = require('./creates/invoice/delete');
const invoiceSend = require('./creates/invoice/send');
const invoiceMarkPaid = require('./creates/invoice/mark_paid');

// Contact Actions
const contactCreate = require('./creates/contact/create');
const contactUpdate = require('./creates/contact/update');
const contactDelete = require('./creates/contact/delete');

// Attendance Actions
const attendanceCreate = require('./creates/attendance/create');
const attendanceDelete = require('./creates/attendance/delete');

// Task Comment Actions
const taskCommentCreate = require('./creates/task_comment/create');
const taskCommentUpdate = require('./creates/task_comment/update');
const taskCommentDelete = require('./creates/task_comment/delete');

// Task Subtask Actions
const taskSubtaskCreate = require('./creates/task_subtask/create');
const taskSubtaskUpdate = require('./creates/task_subtask/update');
const taskSubtaskDelete = require('./creates/task_subtask/delete');

// Task Product Actions
const taskProductCreate = require('./creates/task_product/create');
const taskProductUpdate = require('./creates/task_product/update');
const taskProductDelete = require('./creates/task_product/delete');

// Team Actions
const teamCreate = require('./creates/team/create');
const teamUpdate = require('./creates/team/update');
const teamDelete = require('./creates/team/delete');

// Journal Actions
const journalCreate = require('./creates/journal/create');
const journalUpdate = require('./creates/journal/update');
const journalDelete = require('./creates/journal/delete');

// Product (Global Catalog) Actions
const productCreate = require('./creates/product/create');
const productUpdate = require('./creates/product/update');
const productDelete = require('./creates/product/delete');

// Overtime Actions
const overtimeCreate = require('./creates/overtime/create');
const overtimeUpdate = require('./creates/overtime/update');
const overtimeDelete = require('./creates/overtime/delete');

// Vacation Actions
const vacationCreate = require('./creates/vacation/create');
const vacationUpdate = require('./creates/vacation/update');
const vacationDelete = require('./creates/vacation/delete');

// Potential Invoice Actions
const potentialInvoiceConvert = require('./creates/potential_invoice/convert_to_invoice');

// VAT Rate Actions
const vatRateCreate = require('./creates/vat_rate/create');
const vatRateUpdate = require('./creates/vat_rate/update');
const vatRateDelete = require('./creates/vat_rate/delete');

// Organization Member Actions
const organizationMemberCreate = require('./creates/organization_member/create');
const organizationMemberDelete = require('./creates/organization_member/delete');

// Timetable Actions
const timetableCreate = require('./creates/timetable/create');
const timetableUpdate = require('./creates/timetable/update');
const timetableDelete = require('./creates/timetable/delete');

// Workspace Actions
const workspaceUpdate = require('./creates/workspace/update');

// Account Actions
const accountUpdate = require('./creates/account/update');

// Notification Actions
const notificationMarkRead = require('./creates/notification/mark_read');
const notificationMarkAllRead = require('./creates/notification/mark_all_read');

// Project Document Actions
const projectDocumentCreate = require('./creates/project_document/create');
const projectDocumentDelete = require('./creates/project_document/delete');

// Project Upload Actions
const projectUploadDelete = require('./creates/project_upload/delete');

// Task Pipeline Actions
const taskPipelineCreate = require('./creates/task_pipeline/create');
const taskPipelineUpdate = require('./creates/task_pipeline/update');
const taskPipelineDelete = require('./creates/task_pipeline/delete');

// Task Pipeline Item Actions
const taskPipelineItemCreate = require('./creates/task_pipeline_item/create');
const taskPipelineItemUpdate = require('./creates/task_pipeline_item/update');
const taskPipelineItemDelete = require('./creates/task_pipeline_item/delete');

// Employee Time Off Actions
const employeeTimeOffCreate = require('./creates/employee_time_off/create');
const employeeTimeOffDelete = require('./creates/employee_time_off/delete');

// Product Category Actions
const productCategoryCreate = require('./creates/product_category/create');
const productCategoryUpdate = require('./creates/product_category/update');
const productCategoryDelete = require('./creates/product_category/delete');

// Sales Actions
const salesCreate = require('./creates/sales/create');
const salesUpdate = require('./creates/sales/update');
const salesDelete = require('./creates/sales/delete');

// Project Settings Actions
const projectSettingsUpdate = require('./creates/project_settings/update');

// Task Settings Actions
const taskSettingsUpdate = require('./creates/task_settings/update');

// Task Stack Actions
const taskStackCreate = require('./creates/task_stack/create');
const taskStackUpdate = require('./creates/task_stack/update');
const taskStackDelete = require('./creates/task_stack/delete');

// Organization Member Journal Actions
const organizationMemberJournalCreate = require('./creates/organization_member_journal/create');
const organizationMemberJournalDelete = require('./creates/organization_member_journal/delete');

// Project Documentation Actions
const projectDocumentationCreate = require('./creates/project_documentation/create');
const projectDocumentationUpdate = require('./creates/project_documentation/update');
const projectDocumentationDelete = require('./creates/project_documentation/delete');

// Project Journal Actions
const projectJournalCreate = require('./creates/project_journal/create');

// Task Searches
const taskFind = require('./searches/task/find');
const taskGet = require('./searches/task/get');
const projectListSearch = require('./searches/project/list');

// Organization Searches
const organizationFind = require('./searches/organization/find');
const organizationGet = require('./searches/organization/get');

// Project Searches
const projectFind = require('./searches/project/find');
const projectGet = require('./searches/project/get');

// Employee Searches
const employeeFind = require('./searches/employee/find');
const employeeGet = require('./searches/employee/get');

// Time Booking Searches
const timeBookingFind = require('./searches/time_booking/find');
const timeBookingGet = require('./searches/time_booking/get');

// Invoice Searches
const invoiceFind = require('./searches/invoice/find');
const invoiceGet = require('./searches/invoice/get');

// Contact Searches
const contactFind = require('./searches/contact/find');
const contactGet = require('./searches/contact/get');

// Attendance Searches
const attendanceFind = require('./searches/attendance/find');
const attendanceGet = require('./searches/attendance/get');

// Task Comment Searches
const taskCommentFind = require('./searches/task_comment/find');

// Task Subtask Searches
const taskSubtaskFind = require('./searches/task_subtask/find');

// Task Product Searches
const taskProductFind = require('./searches/task_product/find');

// Team Searches
const teamFind = require('./searches/team/find');
const teamGet = require('./searches/team/get');

// Journal Searches
const journalFind = require('./searches/journal/find');

// Product (Global Catalog) Searches
const productFind = require('./searches/product/find');
const productGet = require('./searches/product/get');

// Overtime Searches
const overtimeFind = require('./searches/overtime/find');
const overtimeGet = require('./searches/overtime/get');

// Vacation Searches
const vacationFind = require('./searches/vacation/find');
const vacationGet = require('./searches/vacation/get');

// Potential Invoice Searches
const potentialInvoiceFind = require('./searches/potential_invoice/find');
const potentialInvoiceGet = require('./searches/potential_invoice/get');

// VAT Rate Searches
const vatRateFind = require('./searches/vat_rate/find');

// Organization Member Searches
const organizationMemberFind = require('./searches/organization_member/find');

// Timetable Searches
const timetableFind = require('./searches/timetable/find');
const timetableGet = require('./searches/timetable/get');

// Role Searches
const roleFind = require('./searches/role/find');
const roleGet = require('./searches/role/get');

// Workspace Searches
const workspaceGet = require('./searches/workspace/get');

// Account Searches
const accountGet = require('./searches/account/get');

// Notification Searches
const notificationFind = require('./searches/notification/find');

// Project Document Searches
const projectDocumentFind = require('./searches/project_document/find');

// Project Upload Searches
const projectUploadFind = require('./searches/project_upload/find');

// Task Pipeline Searches
const taskPipelineFind = require('./searches/task_pipeline/find');
const taskPipelineGet = require('./searches/task_pipeline/get');

// Task Pipeline Item Searches
const taskPipelineItemFind = require('./searches/task_pipeline_item/find');

// Employee Time Off Searches
const employeeTimeOffFind = require('./searches/employee_time_off/find');

// Product Category Searches
const productCategoryFind = require('./searches/product_category/find');
const productCategoryGet = require('./searches/product_category/get');

// Sales Searches
const salesFind = require('./searches/sales/find');
const salesGet = require('./searches/sales/get');

// Insight Searches
const insightRevenue = require('./searches/insight/revenue');
const insightUtilization = require('./searches/insight/utilization');
const insightProfitability = require('./searches/insight/profitability');

// Project Settings Searches
const projectSettingsGet = require('./searches/project_settings/get');

// Task Settings Searches
const taskSettingsGet = require('./searches/task_settings/get');

// Task Stack Searches
const taskStackFind = require('./searches/task_stack/find');
const taskStackGet = require('./searches/task_stack/get');

// Administration Searches
const administrationAuditLog = require('./searches/administration/audit_log');
const administrationUsage = require('./searches/administration/usage');

// Organization Member Journal Searches
const organizationMemberJournalFind = require('./searches/organization_member_journal/find');

// Project Documentation Searches
const projectDocumentationFind = require('./searches/project_documentation/find');
const projectDocumentationGet = require('./searches/project_documentation/get');

// Project Journal Searches
const projectJournalFind = require('./searches/project_journal/find');
const projectJournalGet = require('./searches/project_journal/get');

// Hidden Triggers (for dynamic dropdowns)
const projectList = require('./triggers/project_list');
const taskTypeList = require('./triggers/task_type_list');
const taskStatusList = require('./triggers/task_status_list');
const employeeList = require('./triggers/employee_list');
const organizationList = require('./triggers/organization_list');
const projectCategoryList = require('./triggers/project_category_list');
const projectStatusList = require('./triggers/project_status_list');
const projectPhaseList = require('./triggers/project_phase_list');
const teamList = require('./triggers/team_list');
const activityList = require('./triggers/activity_list');
const productList = require('./triggers/product_list');
const productCategoryList = require('./triggers/product_category_list');
const timetableList = require('./triggers/timetable_list');
const roleList = require('./triggers/role_list');
const taskPipelineList = require('./triggers/task_pipeline_list');
const taskStackList = require('./triggers/task_stack_list');

// Extract only the authentication properties (without addApiKeyToHeader)
const authentication = {
  type: authModule.type,
  fields: authModule.fields,
  test: authModule.test,
  connectionLabel: authModule.connectionLabel,
};

module.exports = {
  version: require('./package.json').version,
  platformVersion: require('zapier-platform-core').version,

  // Disable automatic input data cleaning for predictability (fixes D028 warnings)
  flags: {
    skipHttpPatch: true,
    cleanInputData: false,
  },

  // Authentication configuration (clean, without middleware)
  authentication: authentication,
  
  // Middleware to add authentication to all requests
  beforeRequest: [addApiKeyToHeader],

  // Optional middleware for response handling
  afterResponse: [],

  // Resources (will be added incrementally)
  resources: {},

  // Triggers (polling-based, will be added later)
  triggers: {
    [projectList.key]: projectList,
    [taskTypeList.key]: taskTypeList,
    [taskStatusList.key]: taskStatusList,
    [employeeList.key]: employeeList,
    [organizationList.key]: organizationList,
    [projectCategoryList.key]: projectCategoryList,
    [projectStatusList.key]: projectStatusList,
    [projectPhaseList.key]: projectPhaseList,
    [teamList.key]: teamList,
    [activityList.key]: activityList,
    [productList.key]: productList,
    [productCategoryList.key]: productCategoryList,
    [timetableList.key]: timetableList,
    [roleList.key]: roleList,
    [taskPipelineList.key]: taskPipelineList,
    [taskStackList.key]: taskStackList,
  },

  // Searches (GET operations)
  searches: {
    [taskFind.key]: taskFind,
    [taskGet.key]: taskGet,
    [projectListSearch.key]: projectListSearch,
    [organizationFind.key]: organizationFind,
    [organizationGet.key]: organizationGet,
    [projectFind.key]: projectFind,
    [projectGet.key]: projectGet,
    [employeeFind.key]: employeeFind,
    [employeeGet.key]: employeeGet,
    [timeBookingFind.key]: timeBookingFind,
    [timeBookingGet.key]: timeBookingGet,
    [invoiceFind.key]: invoiceFind,
    [invoiceGet.key]: invoiceGet,
    [contactFind.key]: contactFind,
    [contactGet.key]: contactGet,
    [attendanceFind.key]: attendanceFind,
    [attendanceGet.key]: attendanceGet,
    [taskCommentFind.key]: taskCommentFind,
    [taskSubtaskFind.key]: taskSubtaskFind,
    [taskProductFind.key]: taskProductFind,
    [teamFind.key]: teamFind,
    [teamGet.key]: teamGet,
    [journalFind.key]: journalFind,
    [productFind.key]: productFind,
    [productGet.key]: productGet,
    [overtimeFind.key]: overtimeFind,
    [overtimeGet.key]: overtimeGet,
    [vacationFind.key]: vacationFind,
    [vacationGet.key]: vacationGet,
    [potentialInvoiceFind.key]: potentialInvoiceFind,
    [potentialInvoiceGet.key]: potentialInvoiceGet,
    [vatRateFind.key]: vatRateFind,
    [organizationMemberFind.key]: organizationMemberFind,
    [timetableFind.key]: timetableFind,
    [timetableGet.key]: timetableGet,
    [roleFind.key]: roleFind,
    [roleGet.key]: roleGet,
    [workspaceGet.key]: workspaceGet,
    [accountGet.key]: accountGet,
    [notificationFind.key]: notificationFind,
    [projectDocumentFind.key]: projectDocumentFind,
    [projectUploadFind.key]: projectUploadFind,
    [taskPipelineFind.key]: taskPipelineFind,
    [taskPipelineGet.key]: taskPipelineGet,
    [taskPipelineItemFind.key]: taskPipelineItemFind,
    [employeeTimeOffFind.key]: employeeTimeOffFind,
    [productCategoryFind.key]: productCategoryFind,
    [productCategoryGet.key]: productCategoryGet,
    [salesFind.key]: salesFind,
    [salesGet.key]: salesGet,
    [insightRevenue.key]: insightRevenue,
    [insightUtilization.key]: insightUtilization,
    [insightProfitability.key]: insightProfitability,

    // Project Settings
    [projectSettingsGet.key]: projectSettingsGet,

    // Task Settings
    [taskSettingsGet.key]: taskSettingsGet,

    // Task Stack
    [taskStackFind.key]: taskStackFind,
    [taskStackGet.key]: taskStackGet,

    // Administration
    [administrationAuditLog.key]: administrationAuditLog,
    [administrationUsage.key]: administrationUsage,

    // Organization Member Journal
    [organizationMemberJournalFind.key]: organizationMemberJournalFind,

    // Project Documentation
    [projectDocumentationFind.key]: projectDocumentationFind,
    [projectDocumentationGet.key]: projectDocumentationGet,

    // Project Journal
    [projectJournalFind.key]: projectJournalFind,
    [projectJournalGet.key]: projectJournalGet,
  },

  // Creates (POST/PUT/PATCH/DELETE operations)
  creates: {
    [taskCreate.key]: taskCreate,
    [taskUpdate.key]: taskUpdate,
    [taskDelete.key]: taskDelete,
    [organizationCreate.key]: organizationCreate,
    [organizationUpdate.key]: organizationUpdate,
    [organizationDelete.key]: organizationDelete,
    [projectCreate.key]: projectCreate,
    [projectUpdate.key]: projectUpdate,
    [projectDelete.key]: projectDelete,
    [timeBookingCreate.key]: timeBookingCreate,
    [timeBookingUpdate.key]: timeBookingUpdate,
    [timeBookingDelete.key]: timeBookingDelete,
    [invoiceCreate.key]: invoiceCreate,
    [invoiceUpdate.key]: invoiceUpdate,
    [invoiceDelete.key]: invoiceDelete,
    [invoiceSend.key]: invoiceSend,
    [invoiceMarkPaid.key]: invoiceMarkPaid,
    [contactCreate.key]: contactCreate,
    [contactUpdate.key]: contactUpdate,
    [contactDelete.key]: contactDelete,
    [attendanceCreate.key]: attendanceCreate,
    [attendanceDelete.key]: attendanceDelete,
    [taskCommentCreate.key]: taskCommentCreate,
    [taskCommentUpdate.key]: taskCommentUpdate,
    [taskCommentDelete.key]: taskCommentDelete,
    [taskSubtaskCreate.key]: taskSubtaskCreate,
    [taskSubtaskUpdate.key]: taskSubtaskUpdate,
    [taskSubtaskDelete.key]: taskSubtaskDelete,
    [taskProductCreate.key]: taskProductCreate,
    [taskProductUpdate.key]: taskProductUpdate,
    [taskProductDelete.key]: taskProductDelete,
    [teamCreate.key]: teamCreate,
    [teamUpdate.key]: teamUpdate,
    [teamDelete.key]: teamDelete,
    [journalCreate.key]: journalCreate,
    [journalUpdate.key]: journalUpdate,
    [journalDelete.key]: journalDelete,
    [productCreate.key]: productCreate,
    [productUpdate.key]: productUpdate,
    [productDelete.key]: productDelete,
    [overtimeCreate.key]: overtimeCreate,
    [overtimeUpdate.key]: overtimeUpdate,
    [overtimeDelete.key]: overtimeDelete,
    [vacationCreate.key]: vacationCreate,
    [vacationUpdate.key]: vacationUpdate,
    [vacationDelete.key]: vacationDelete,
    [potentialInvoiceConvert.key]: potentialInvoiceConvert,
    [vatRateCreate.key]: vatRateCreate,
    [vatRateUpdate.key]: vatRateUpdate,
    [vatRateDelete.key]: vatRateDelete,
    [organizationMemberCreate.key]: organizationMemberCreate,
    [organizationMemberDelete.key]: organizationMemberDelete,
    [timetableCreate.key]: timetableCreate,
    [timetableUpdate.key]: timetableUpdate,
    [timetableDelete.key]: timetableDelete,
    [workspaceUpdate.key]: workspaceUpdate,
    [accountUpdate.key]: accountUpdate,
    [notificationMarkRead.key]: notificationMarkRead,
    [notificationMarkAllRead.key]: notificationMarkAllRead,
    [projectDocumentCreate.key]: projectDocumentCreate,
    [projectDocumentDelete.key]: projectDocumentDelete,
    [projectUploadDelete.key]: projectUploadDelete,
    [taskPipelineCreate.key]: taskPipelineCreate,
    [taskPipelineUpdate.key]: taskPipelineUpdate,
    [taskPipelineDelete.key]: taskPipelineDelete,
    [taskPipelineItemCreate.key]: taskPipelineItemCreate,
    [taskPipelineItemUpdate.key]: taskPipelineItemUpdate,
    [taskPipelineItemDelete.key]: taskPipelineItemDelete,
    [employeeTimeOffCreate.key]: employeeTimeOffCreate,
    [employeeTimeOffDelete.key]: employeeTimeOffDelete,
    [productCategoryCreate.key]: productCategoryCreate,
    [productCategoryUpdate.key]: productCategoryUpdate,
    [productCategoryDelete.key]: productCategoryDelete,
    [salesCreate.key]: salesCreate,
    [salesUpdate.key]: salesUpdate,
    [salesDelete.key]: salesDelete,

    // Project Settings
    [projectSettingsUpdate.key]: projectSettingsUpdate,

    // Task Settings
    [taskSettingsUpdate.key]: taskSettingsUpdate,

    // Task Stack
    [taskStackCreate.key]: taskStackCreate,
    [taskStackUpdate.key]: taskStackUpdate,
    [taskStackDelete.key]: taskStackDelete,

    // Organization Member Journal
    [organizationMemberJournalCreate.key]: organizationMemberJournalCreate,
    [organizationMemberJournalDelete.key]: organizationMemberJournalDelete,

    // Project Documentation
    [projectDocumentationCreate.key]: projectDocumentationCreate,
    [projectDocumentationUpdate.key]: projectDocumentationUpdate,
    [projectDocumentationDelete.key]: projectDocumentationDelete,

    // Project Journal
    [projectJournalCreate.key]: projectJournalCreate,
  },
};

