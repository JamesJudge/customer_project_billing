import { ConnectorConfig, DataConnect, OperationOptions, ExecuteOperationResponse } from 'firebase-admin/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;


export interface CreateCustomerData {
  customer_insert: Customer_Key;
}

export interface CreateCustomerVariables {
  name: string;
  email: string;
  authId: string;
  phoneNumber?: string | null;
  companyName?: string | null;
}

export interface CreateInvoiceData {
  invoice_insert: Invoice_Key;
}

export interface CreateInvoiceLineData {
  invoiceLine_insert: InvoiceLine_Key;
}

export interface CreateInvoiceLineVariables {
  invoiceId: UUIDString;
  description: string;
  quantity: number;
  unitAmount: number;
  amount: number;
  timeEntryId?: UUIDString | null;
}

export interface CreateInvoiceVariables {
  totalAmount: number;
  status: string;
  customerId: UUIDString;
  projectId: UUIDString;
  dueDate?: DateString | null;
  currency?: string | null;
  invoiceNumber?: string | null;
  notes?: string | null;
}

export interface CreateMilestoneData {
  milestone_insert: Milestone_Key;
}

export interface CreateMilestoneVariables {
  title: string;
  dueDate: DateString;
  projectId: UUIDString;
  status: string;
}

export interface CreatePaymentData {
  payment_insert: Payment_Key;
}

export interface CreatePaymentVariables {
  invoiceId: UUIDString;
  providerOrderId?: string | null;
  providerCaptureId?: string | null;
  status: string;
  amount: number;
  currency: string;
  payerId?: string | null;
}

export interface CreateProjectData {
  project_insert: Project_Key;
}

export interface CreateProjectVariables {
  title: string;
  status: string;
  customerId: UUIDString;
}

export interface CreateTimeEntryData {
  timeEntry_insert: TimeEntry_Key;
}

export interface CreateTimeEntryVariables {
  hours: number;
  date: DateString;
  workDescription: string;
  projectId?: UUIDString | null;
  milestoneId?: UUIDString | null;
}

export interface CustomerDeleteEligibilityData {
  customer?: {
    authId: string;
  };
  projects: ({
    id: UUIDString;
  } & Project_Key)[];
  invoices: ({
    id: UUIDString;
  } & Invoice_Key)[];
}

export interface CustomerDeleteEligibilityVariables {
  id: UUIDString;
}

export interface Customer_Key {
  id: UUIDString;
  __typename?: 'Customer_Key';
}

export interface DeleteCustomerData {
  customer_delete?: Customer_Key | null;
}

export interface DeleteCustomerVariables {
  id: UUIDString;
}

export interface DeleteInvoiceData {
  invoice_delete?: Invoice_Key | null;
}

export interface DeleteInvoiceVariables {
  id: UUIDString;
}

export interface DeleteMilestoneData {
  milestone_delete?: Milestone_Key | null;
}

export interface DeleteMilestoneVariables {
  id: UUIDString;
}

export interface DeleteProjectData {
  project_delete?: Project_Key | null;
}

export interface DeleteProjectVariables {
  id: UUIDString;
}

export interface DeleteTimeEntryData {
  timeEntry_delete?: TimeEntry_Key | null;
}

export interface DeleteTimeEntryVariables {
  id: UUIDString;
}

export interface GetCustomerByAuthIdData {
  customers: ({
    id: UUIDString;
    name: string;
    email: string;
  } & Customer_Key)[];
}

export interface GetCustomerByAuthIdVariables {
  authId: string;
}

export interface GetCustomerData {
  customer?: {
    name: string;
    email: string;
    authId: string;
  };
}

export interface GetCustomerVariables {
  id: UUIDString;
}

export interface GetInvoiceData {
  invoice?: {
    id: UUIDString;
    totalAmount: number;
    status: string;
    dueDate?: DateString | null;
    currency?: string | null;
    customer: {
      id: UUIDString;
      authId: string;
    } & Customer_Key;
    project: {
      id: UUIDString;
      title: string;
    } & Project_Key;
  } & Invoice_Key;
}

export interface GetInvoiceVariables {
  id: UUIDString;
}

export interface GetMilestoneData {
  milestone?: {
    title: string;
    dueDate: DateString;
    status: string;
  };
}

export interface GetMilestoneVariables {
  id: UUIDString;
}

export interface GetProjectData {
  project?: {
    title: string;
    status: string;
    customer: {
      name: string;
    };
  };
}

export interface GetProjectVariables {
  id: UUIDString;
}

export interface GetTimeEntryData {
  timeEntry?: {
    hours: number;
    date: DateString;
    workDescription: string;
  };
}

export interface GetTimeEntryVariables {
  id: UUIDString;
}

export interface InvoiceLine_Key {
  id: UUIDString;
  __typename?: 'InvoiceLine_Key';
}

export interface Invoice_Key {
  id: UUIDString;
  __typename?: 'Invoice_Key';
}

export interface ListCustomersData {
  customers: ({
    id: UUIDString;
    name: string;
    email: string;
    phoneNumber?: string | null;
    companyName?: string | null;
    authId: string;
  } & Customer_Key)[];
}

export interface ListInvoicesData {
  invoices: ({
    id: UUIDString;
    totalAmount: number;
    status: string;
    dueDate?: DateString | null;
    currency?: string | null;
    invoiceNumber?: string | null;
    customer: {
      id: UUIDString;
      name: string;
    } & Customer_Key;
    project: {
      id: UUIDString;
      title: string;
    } & Project_Key;
  } & Invoice_Key)[];
}

export interface ListMilestonesData {
  milestones: ({
    id: UUIDString;
    title: string;
    dueDate: DateString;
    status: string;
    description?: string | null;
    project: {
      id: UUIDString;
      title: string;
    } & Project_Key;
  } & Milestone_Key)[];
}

export interface ListProjectsData {
  projects: ({
    id: UUIDString;
    title: string;
    status: string;
    description?: string | null;
    startDate?: DateString | null;
    endDate?: DateString | null;
    customer: {
      id: UUIDString;
      name: string;
    } & Customer_Key;
  } & Project_Key)[];
}

export interface ListTimeEntriesData {
  timeEntries: ({
    id: UUIDString;
    hours: number;
    date: DateString;
    workDescription: string;
    hourlyRateApplied?: number | null;
    project?: {
      id: UUIDString;
      title: string;
    } & Project_Key;
    milestone?: {
      id: UUIDString;
      title: string;
      project: {
        id: UUIDString;
        title: string;
      } & Project_Key;
    } & Milestone_Key;
  } & TimeEntry_Key)[];
}

export interface Milestone_Key {
  id: UUIDString;
  __typename?: 'Milestone_Key';
}

export interface MyInvoicesData {
  invoices: ({
    id: UUIDString;
    totalAmount: number;
    status: string;
    dueDate?: DateString | null;
    currency?: string | null;
    invoiceNumber?: string | null;
    customer: {
      id: UUIDString;
      name: string;
    } & Customer_Key;
    project: {
      id: UUIDString;
      title: string;
    } & Project_Key;
  } & Invoice_Key)[];
}

export interface MyMilestonesData {
  milestones: ({
    id: UUIDString;
    title: string;
    dueDate: DateString;
    status: string;
    description?: string | null;
    project: {
      id: UUIDString;
      title: string;
    } & Project_Key;
  } & Milestone_Key)[];
}

export interface MyProjectsData {
  projects: ({
    id: UUIDString;
    title: string;
    status: string;
    description?: string | null;
    startDate?: DateString | null;
    endDate?: DateString | null;
    customer: {
      id: UUIDString;
      name: string;
    } & Customer_Key;
  } & Project_Key)[];
}

export interface Payment_Key {
  id: UUIDString;
  __typename?: 'Payment_Key';
}

export interface Project_Key {
  id: UUIDString;
  __typename?: 'Project_Key';
}

export interface TimeEntry_Key {
  id: UUIDString;
  __typename?: 'TimeEntry_Key';
}

export interface UpdateCustomerData {
  customer_update?: Customer_Key | null;
}

export interface UpdateCustomerVariables {
  id: UUIDString;
  name?: string | null;
  email?: string | null;
  authId?: string | null;
  phoneNumber?: string | null;
  companyName?: string | null;
}

export interface UpdateInvoiceData {
  invoice_update?: Invoice_Key | null;
}

export interface UpdateInvoiceVariables {
  id: UUIDString;
  status?: string | null;
  paidAt?: TimestampString | null;
}

export interface UpdateMilestoneData {
  milestone_update?: Milestone_Key | null;
}

export interface UpdateMilestoneVariables {
  id: UUIDString;
  title?: string | null;
  dueDate?: DateString | null;
  status?: string | null;
  description?: string | null;
}

export interface UpdateProjectData {
  project_update?: Project_Key | null;
}

export interface UpdateProjectVariables {
  id: UUIDString;
  title?: string | null;
  status?: string | null;
  description?: string | null;
  startDate?: DateString | null;
  endDate?: DateString | null;
}

export interface UpdateTimeEntryData {
  timeEntry_update?: TimeEntry_Key | null;
}

export interface UpdateTimeEntryVariables {
  id: UUIDString;
  hours?: number | null;
}

/** Generated Node Admin SDK operation action function for the 'CreateCustomer' Mutation. Allow users to execute without passing in DataConnect. */
export function createCustomer(dc: DataConnect, vars: CreateCustomerVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateCustomerData>>;
/** Generated Node Admin SDK operation action function for the 'CreateCustomer' Mutation. Allow users to pass in custom DataConnect instances. */
export function createCustomer(vars: CreateCustomerVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateCustomerData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateCustomer' Mutation. Allow users to execute without passing in DataConnect. */
export function updateCustomer(dc: DataConnect, vars: UpdateCustomerVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateCustomerData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateCustomer' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateCustomer(vars: UpdateCustomerVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateCustomerData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteCustomer' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteCustomer(dc: DataConnect, vars: DeleteCustomerVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteCustomerData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteCustomer' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteCustomer(vars: DeleteCustomerVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteCustomerData>>;

/** Generated Node Admin SDK operation action function for the 'CustomerDeleteEligibility' Query. Allow users to execute without passing in DataConnect. */
export function customerDeleteEligibility(dc: DataConnect, vars: CustomerDeleteEligibilityVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CustomerDeleteEligibilityData>>;
/** Generated Node Admin SDK operation action function for the 'CustomerDeleteEligibility' Query. Allow users to pass in custom DataConnect instances. */
export function customerDeleteEligibility(vars: CustomerDeleteEligibilityVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CustomerDeleteEligibilityData>>;

/** Generated Node Admin SDK operation action function for the 'GetCustomer' Query. Allow users to execute without passing in DataConnect. */
export function getCustomer(dc: DataConnect, vars: GetCustomerVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetCustomerData>>;
/** Generated Node Admin SDK operation action function for the 'GetCustomer' Query. Allow users to pass in custom DataConnect instances. */
export function getCustomer(vars: GetCustomerVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetCustomerData>>;

/** Generated Node Admin SDK operation action function for the 'GetCustomerByAuthId' Query. Allow users to execute without passing in DataConnect. */
export function getCustomerByAuthId(dc: DataConnect, vars: GetCustomerByAuthIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetCustomerByAuthIdData>>;
/** Generated Node Admin SDK operation action function for the 'GetCustomerByAuthId' Query. Allow users to pass in custom DataConnect instances. */
export function getCustomerByAuthId(vars: GetCustomerByAuthIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetCustomerByAuthIdData>>;

/** Generated Node Admin SDK operation action function for the 'ListCustomers' Query. Allow users to execute without passing in DataConnect. */
export function listCustomers(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListCustomersData>>;
/** Generated Node Admin SDK operation action function for the 'ListCustomers' Query. Allow users to pass in custom DataConnect instances. */
export function listCustomers(options?: OperationOptions): Promise<ExecuteOperationResponse<ListCustomersData>>;

/** Generated Node Admin SDK operation action function for the 'CreateProject' Mutation. Allow users to execute without passing in DataConnect. */
export function createProject(dc: DataConnect, vars: CreateProjectVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateProjectData>>;
/** Generated Node Admin SDK operation action function for the 'CreateProject' Mutation. Allow users to pass in custom DataConnect instances. */
export function createProject(vars: CreateProjectVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateProjectData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateProject' Mutation. Allow users to execute without passing in DataConnect. */
export function updateProject(dc: DataConnect, vars: UpdateProjectVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateProjectData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateProject' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateProject(vars: UpdateProjectVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateProjectData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteProject' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteProject(dc: DataConnect, vars: DeleteProjectVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteProjectData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteProject' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteProject(vars: DeleteProjectVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteProjectData>>;

/** Generated Node Admin SDK operation action function for the 'GetProject' Query. Allow users to execute without passing in DataConnect. */
export function getProject(dc: DataConnect, vars: GetProjectVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetProjectData>>;
/** Generated Node Admin SDK operation action function for the 'GetProject' Query. Allow users to pass in custom DataConnect instances. */
export function getProject(vars: GetProjectVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetProjectData>>;

/** Generated Node Admin SDK operation action function for the 'ListProjects' Query. Allow users to execute without passing in DataConnect. */
export function listProjects(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListProjectsData>>;
/** Generated Node Admin SDK operation action function for the 'ListProjects' Query. Allow users to pass in custom DataConnect instances. */
export function listProjects(options?: OperationOptions): Promise<ExecuteOperationResponse<ListProjectsData>>;

/** Generated Node Admin SDK operation action function for the 'CreateMilestone' Mutation. Allow users to execute without passing in DataConnect. */
export function createMilestone(dc: DataConnect, vars: CreateMilestoneVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateMilestoneData>>;
/** Generated Node Admin SDK operation action function for the 'CreateMilestone' Mutation. Allow users to pass in custom DataConnect instances. */
export function createMilestone(vars: CreateMilestoneVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateMilestoneData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateMilestone' Mutation. Allow users to execute without passing in DataConnect. */
export function updateMilestone(dc: DataConnect, vars: UpdateMilestoneVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateMilestoneData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateMilestone' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateMilestone(vars: UpdateMilestoneVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateMilestoneData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteMilestone' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteMilestone(dc: DataConnect, vars: DeleteMilestoneVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteMilestoneData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteMilestone' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteMilestone(vars: DeleteMilestoneVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteMilestoneData>>;

/** Generated Node Admin SDK operation action function for the 'GetMilestone' Query. Allow users to execute without passing in DataConnect. */
export function getMilestone(dc: DataConnect, vars: GetMilestoneVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetMilestoneData>>;
/** Generated Node Admin SDK operation action function for the 'GetMilestone' Query. Allow users to pass in custom DataConnect instances. */
export function getMilestone(vars: GetMilestoneVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetMilestoneData>>;

/** Generated Node Admin SDK operation action function for the 'ListMilestones' Query. Allow users to execute without passing in DataConnect. */
export function listMilestones(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListMilestonesData>>;
/** Generated Node Admin SDK operation action function for the 'ListMilestones' Query. Allow users to pass in custom DataConnect instances. */
export function listMilestones(options?: OperationOptions): Promise<ExecuteOperationResponse<ListMilestonesData>>;

/** Generated Node Admin SDK operation action function for the 'CreateTimeEntry' Mutation. Allow users to execute without passing in DataConnect. */
export function createTimeEntry(dc: DataConnect, vars: CreateTimeEntryVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateTimeEntryData>>;
/** Generated Node Admin SDK operation action function for the 'CreateTimeEntry' Mutation. Allow users to pass in custom DataConnect instances. */
export function createTimeEntry(vars: CreateTimeEntryVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateTimeEntryData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateTimeEntry' Mutation. Allow users to execute without passing in DataConnect. */
export function updateTimeEntry(dc: DataConnect, vars: UpdateTimeEntryVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateTimeEntryData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateTimeEntry' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateTimeEntry(vars: UpdateTimeEntryVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateTimeEntryData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteTimeEntry' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteTimeEntry(dc: DataConnect, vars: DeleteTimeEntryVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteTimeEntryData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteTimeEntry' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteTimeEntry(vars: DeleteTimeEntryVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteTimeEntryData>>;

/** Generated Node Admin SDK operation action function for the 'GetTimeEntry' Query. Allow users to execute without passing in DataConnect. */
export function getTimeEntry(dc: DataConnect, vars: GetTimeEntryVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetTimeEntryData>>;
/** Generated Node Admin SDK operation action function for the 'GetTimeEntry' Query. Allow users to pass in custom DataConnect instances. */
export function getTimeEntry(vars: GetTimeEntryVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetTimeEntryData>>;

/** Generated Node Admin SDK operation action function for the 'ListTimeEntries' Query. Allow users to execute without passing in DataConnect. */
export function listTimeEntries(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTimeEntriesData>>;
/** Generated Node Admin SDK operation action function for the 'ListTimeEntries' Query. Allow users to pass in custom DataConnect instances. */
export function listTimeEntries(options?: OperationOptions): Promise<ExecuteOperationResponse<ListTimeEntriesData>>;

/** Generated Node Admin SDK operation action function for the 'CreateInvoice' Mutation. Allow users to execute without passing in DataConnect. */
export function createInvoice(dc: DataConnect, vars: CreateInvoiceVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateInvoiceData>>;
/** Generated Node Admin SDK operation action function for the 'CreateInvoice' Mutation. Allow users to pass in custom DataConnect instances. */
export function createInvoice(vars: CreateInvoiceVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateInvoiceData>>;

/** Generated Node Admin SDK operation action function for the 'CreateInvoiceLine' Mutation. Allow users to execute without passing in DataConnect. */
export function createInvoiceLine(dc: DataConnect, vars: CreateInvoiceLineVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateInvoiceLineData>>;
/** Generated Node Admin SDK operation action function for the 'CreateInvoiceLine' Mutation. Allow users to pass in custom DataConnect instances. */
export function createInvoiceLine(vars: CreateInvoiceLineVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateInvoiceLineData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateInvoice' Mutation. Allow users to execute without passing in DataConnect. */
export function updateInvoice(dc: DataConnect, vars: UpdateInvoiceVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateInvoiceData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateInvoice' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateInvoice(vars: UpdateInvoiceVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateInvoiceData>>;

/** Generated Node Admin SDK operation action function for the 'CreatePayment' Mutation. Allow users to execute without passing in DataConnect. */
export function createPayment(dc: DataConnect, vars: CreatePaymentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreatePaymentData>>;
/** Generated Node Admin SDK operation action function for the 'CreatePayment' Mutation. Allow users to pass in custom DataConnect instances. */
export function createPayment(vars: CreatePaymentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreatePaymentData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteInvoice' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteInvoice(dc: DataConnect, vars: DeleteInvoiceVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteInvoiceData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteInvoice' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteInvoice(vars: DeleteInvoiceVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteInvoiceData>>;

/** Generated Node Admin SDK operation action function for the 'GetInvoice' Query. Allow users to execute without passing in DataConnect. */
export function getInvoice(dc: DataConnect, vars: GetInvoiceVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetInvoiceData>>;
/** Generated Node Admin SDK operation action function for the 'GetInvoice' Query. Allow users to pass in custom DataConnect instances. */
export function getInvoice(vars: GetInvoiceVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetInvoiceData>>;

/** Generated Node Admin SDK operation action function for the 'ListInvoices' Query. Allow users to execute without passing in DataConnect. */
export function listInvoices(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListInvoicesData>>;
/** Generated Node Admin SDK operation action function for the 'ListInvoices' Query. Allow users to pass in custom DataConnect instances. */
export function listInvoices(options?: OperationOptions): Promise<ExecuteOperationResponse<ListInvoicesData>>;

/** Generated Node Admin SDK operation action function for the 'MyProjects' Query. Allow users to execute without passing in DataConnect. */
export function myProjects(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<MyProjectsData>>;
/** Generated Node Admin SDK operation action function for the 'MyProjects' Query. Allow users to pass in custom DataConnect instances. */
export function myProjects(options?: OperationOptions): Promise<ExecuteOperationResponse<MyProjectsData>>;

/** Generated Node Admin SDK operation action function for the 'MyMilestones' Query. Allow users to execute without passing in DataConnect. */
export function myMilestones(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<MyMilestonesData>>;
/** Generated Node Admin SDK operation action function for the 'MyMilestones' Query. Allow users to pass in custom DataConnect instances. */
export function myMilestones(options?: OperationOptions): Promise<ExecuteOperationResponse<MyMilestonesData>>;

/** Generated Node Admin SDK operation action function for the 'MyInvoices' Query. Allow users to execute without passing in DataConnect. */
export function myInvoices(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<MyInvoicesData>>;
/** Generated Node Admin SDK operation action function for the 'MyInvoices' Query. Allow users to pass in custom DataConnect instances. */
export function myInvoices(options?: OperationOptions): Promise<ExecuteOperationResponse<MyInvoicesData>>;

