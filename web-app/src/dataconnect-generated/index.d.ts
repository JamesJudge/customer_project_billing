import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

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

interface CreateCustomerRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateCustomerVariables): MutationRef<CreateCustomerData, CreateCustomerVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateCustomerVariables): MutationRef<CreateCustomerData, CreateCustomerVariables>;
  operationName: string;
}
export const createCustomerRef: CreateCustomerRef;

export function createCustomer(vars: CreateCustomerVariables): MutationPromise<CreateCustomerData, CreateCustomerVariables>;
export function createCustomer(dc: DataConnect, vars: CreateCustomerVariables): MutationPromise<CreateCustomerData, CreateCustomerVariables>;

interface UpdateCustomerRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateCustomerVariables): MutationRef<UpdateCustomerData, UpdateCustomerVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateCustomerVariables): MutationRef<UpdateCustomerData, UpdateCustomerVariables>;
  operationName: string;
}
export const updateCustomerRef: UpdateCustomerRef;

export function updateCustomer(vars: UpdateCustomerVariables): MutationPromise<UpdateCustomerData, UpdateCustomerVariables>;
export function updateCustomer(dc: DataConnect, vars: UpdateCustomerVariables): MutationPromise<UpdateCustomerData, UpdateCustomerVariables>;

interface DeleteCustomerRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteCustomerVariables): MutationRef<DeleteCustomerData, DeleteCustomerVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteCustomerVariables): MutationRef<DeleteCustomerData, DeleteCustomerVariables>;
  operationName: string;
}
export const deleteCustomerRef: DeleteCustomerRef;

export function deleteCustomer(vars: DeleteCustomerVariables): MutationPromise<DeleteCustomerData, DeleteCustomerVariables>;
export function deleteCustomer(dc: DataConnect, vars: DeleteCustomerVariables): MutationPromise<DeleteCustomerData, DeleteCustomerVariables>;

interface CustomerDeleteEligibilityRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CustomerDeleteEligibilityVariables): QueryRef<CustomerDeleteEligibilityData, CustomerDeleteEligibilityVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CustomerDeleteEligibilityVariables): QueryRef<CustomerDeleteEligibilityData, CustomerDeleteEligibilityVariables>;
  operationName: string;
}
export const customerDeleteEligibilityRef: CustomerDeleteEligibilityRef;

export function customerDeleteEligibility(vars: CustomerDeleteEligibilityVariables, options?: ExecuteQueryOptions): QueryPromise<CustomerDeleteEligibilityData, CustomerDeleteEligibilityVariables>;
export function customerDeleteEligibility(dc: DataConnect, vars: CustomerDeleteEligibilityVariables, options?: ExecuteQueryOptions): QueryPromise<CustomerDeleteEligibilityData, CustomerDeleteEligibilityVariables>;

interface GetCustomerRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetCustomerVariables): QueryRef<GetCustomerData, GetCustomerVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetCustomerVariables): QueryRef<GetCustomerData, GetCustomerVariables>;
  operationName: string;
}
export const getCustomerRef: GetCustomerRef;

export function getCustomer(vars: GetCustomerVariables, options?: ExecuteQueryOptions): QueryPromise<GetCustomerData, GetCustomerVariables>;
export function getCustomer(dc: DataConnect, vars: GetCustomerVariables, options?: ExecuteQueryOptions): QueryPromise<GetCustomerData, GetCustomerVariables>;

interface GetCustomerByAuthIdRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetCustomerByAuthIdVariables): QueryRef<GetCustomerByAuthIdData, GetCustomerByAuthIdVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetCustomerByAuthIdVariables): QueryRef<GetCustomerByAuthIdData, GetCustomerByAuthIdVariables>;
  operationName: string;
}
export const getCustomerByAuthIdRef: GetCustomerByAuthIdRef;

export function getCustomerByAuthId(vars: GetCustomerByAuthIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetCustomerByAuthIdData, GetCustomerByAuthIdVariables>;
export function getCustomerByAuthId(dc: DataConnect, vars: GetCustomerByAuthIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetCustomerByAuthIdData, GetCustomerByAuthIdVariables>;

interface ListCustomersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListCustomersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListCustomersData, undefined>;
  operationName: string;
}
export const listCustomersRef: ListCustomersRef;

export function listCustomers(options?: ExecuteQueryOptions): QueryPromise<ListCustomersData, undefined>;
export function listCustomers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListCustomersData, undefined>;

interface CreateProjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
  operationName: string;
}
export const createProjectRef: CreateProjectRef;

export function createProject(vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;
export function createProject(dc: DataConnect, vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;

interface UpdateProjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateProjectVariables): MutationRef<UpdateProjectData, UpdateProjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateProjectVariables): MutationRef<UpdateProjectData, UpdateProjectVariables>;
  operationName: string;
}
export const updateProjectRef: UpdateProjectRef;

export function updateProject(vars: UpdateProjectVariables): MutationPromise<UpdateProjectData, UpdateProjectVariables>;
export function updateProject(dc: DataConnect, vars: UpdateProjectVariables): MutationPromise<UpdateProjectData, UpdateProjectVariables>;

interface DeleteProjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteProjectVariables): MutationRef<DeleteProjectData, DeleteProjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteProjectVariables): MutationRef<DeleteProjectData, DeleteProjectVariables>;
  operationName: string;
}
export const deleteProjectRef: DeleteProjectRef;

export function deleteProject(vars: DeleteProjectVariables): MutationPromise<DeleteProjectData, DeleteProjectVariables>;
export function deleteProject(dc: DataConnect, vars: DeleteProjectVariables): MutationPromise<DeleteProjectData, DeleteProjectVariables>;

interface GetProjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetProjectVariables): QueryRef<GetProjectData, GetProjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetProjectVariables): QueryRef<GetProjectData, GetProjectVariables>;
  operationName: string;
}
export const getProjectRef: GetProjectRef;

export function getProject(vars: GetProjectVariables, options?: ExecuteQueryOptions): QueryPromise<GetProjectData, GetProjectVariables>;
export function getProject(dc: DataConnect, vars: GetProjectVariables, options?: ExecuteQueryOptions): QueryPromise<GetProjectData, GetProjectVariables>;

interface ListProjectsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListProjectsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListProjectsData, undefined>;
  operationName: string;
}
export const listProjectsRef: ListProjectsRef;

export function listProjects(options?: ExecuteQueryOptions): QueryPromise<ListProjectsData, undefined>;
export function listProjects(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListProjectsData, undefined>;

interface CreateMilestoneRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateMilestoneVariables): MutationRef<CreateMilestoneData, CreateMilestoneVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateMilestoneVariables): MutationRef<CreateMilestoneData, CreateMilestoneVariables>;
  operationName: string;
}
export const createMilestoneRef: CreateMilestoneRef;

export function createMilestone(vars: CreateMilestoneVariables): MutationPromise<CreateMilestoneData, CreateMilestoneVariables>;
export function createMilestone(dc: DataConnect, vars: CreateMilestoneVariables): MutationPromise<CreateMilestoneData, CreateMilestoneVariables>;

interface UpdateMilestoneRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateMilestoneVariables): MutationRef<UpdateMilestoneData, UpdateMilestoneVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateMilestoneVariables): MutationRef<UpdateMilestoneData, UpdateMilestoneVariables>;
  operationName: string;
}
export const updateMilestoneRef: UpdateMilestoneRef;

export function updateMilestone(vars: UpdateMilestoneVariables): MutationPromise<UpdateMilestoneData, UpdateMilestoneVariables>;
export function updateMilestone(dc: DataConnect, vars: UpdateMilestoneVariables): MutationPromise<UpdateMilestoneData, UpdateMilestoneVariables>;

interface DeleteMilestoneRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteMilestoneVariables): MutationRef<DeleteMilestoneData, DeleteMilestoneVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteMilestoneVariables): MutationRef<DeleteMilestoneData, DeleteMilestoneVariables>;
  operationName: string;
}
export const deleteMilestoneRef: DeleteMilestoneRef;

export function deleteMilestone(vars: DeleteMilestoneVariables): MutationPromise<DeleteMilestoneData, DeleteMilestoneVariables>;
export function deleteMilestone(dc: DataConnect, vars: DeleteMilestoneVariables): MutationPromise<DeleteMilestoneData, DeleteMilestoneVariables>;

interface GetMilestoneRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetMilestoneVariables): QueryRef<GetMilestoneData, GetMilestoneVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetMilestoneVariables): QueryRef<GetMilestoneData, GetMilestoneVariables>;
  operationName: string;
}
export const getMilestoneRef: GetMilestoneRef;

export function getMilestone(vars: GetMilestoneVariables, options?: ExecuteQueryOptions): QueryPromise<GetMilestoneData, GetMilestoneVariables>;
export function getMilestone(dc: DataConnect, vars: GetMilestoneVariables, options?: ExecuteQueryOptions): QueryPromise<GetMilestoneData, GetMilestoneVariables>;

interface ListMilestonesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMilestonesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListMilestonesData, undefined>;
  operationName: string;
}
export const listMilestonesRef: ListMilestonesRef;

export function listMilestones(options?: ExecuteQueryOptions): QueryPromise<ListMilestonesData, undefined>;
export function listMilestones(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMilestonesData, undefined>;

interface CreateTimeEntryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTimeEntryVariables): MutationRef<CreateTimeEntryData, CreateTimeEntryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateTimeEntryVariables): MutationRef<CreateTimeEntryData, CreateTimeEntryVariables>;
  operationName: string;
}
export const createTimeEntryRef: CreateTimeEntryRef;

export function createTimeEntry(vars: CreateTimeEntryVariables): MutationPromise<CreateTimeEntryData, CreateTimeEntryVariables>;
export function createTimeEntry(dc: DataConnect, vars: CreateTimeEntryVariables): MutationPromise<CreateTimeEntryData, CreateTimeEntryVariables>;

interface UpdateTimeEntryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTimeEntryVariables): MutationRef<UpdateTimeEntryData, UpdateTimeEntryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateTimeEntryVariables): MutationRef<UpdateTimeEntryData, UpdateTimeEntryVariables>;
  operationName: string;
}
export const updateTimeEntryRef: UpdateTimeEntryRef;

export function updateTimeEntry(vars: UpdateTimeEntryVariables): MutationPromise<UpdateTimeEntryData, UpdateTimeEntryVariables>;
export function updateTimeEntry(dc: DataConnect, vars: UpdateTimeEntryVariables): MutationPromise<UpdateTimeEntryData, UpdateTimeEntryVariables>;

interface DeleteTimeEntryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteTimeEntryVariables): MutationRef<DeleteTimeEntryData, DeleteTimeEntryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteTimeEntryVariables): MutationRef<DeleteTimeEntryData, DeleteTimeEntryVariables>;
  operationName: string;
}
export const deleteTimeEntryRef: DeleteTimeEntryRef;

export function deleteTimeEntry(vars: DeleteTimeEntryVariables): MutationPromise<DeleteTimeEntryData, DeleteTimeEntryVariables>;
export function deleteTimeEntry(dc: DataConnect, vars: DeleteTimeEntryVariables): MutationPromise<DeleteTimeEntryData, DeleteTimeEntryVariables>;

interface GetTimeEntryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTimeEntryVariables): QueryRef<GetTimeEntryData, GetTimeEntryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetTimeEntryVariables): QueryRef<GetTimeEntryData, GetTimeEntryVariables>;
  operationName: string;
}
export const getTimeEntryRef: GetTimeEntryRef;

export function getTimeEntry(vars: GetTimeEntryVariables, options?: ExecuteQueryOptions): QueryPromise<GetTimeEntryData, GetTimeEntryVariables>;
export function getTimeEntry(dc: DataConnect, vars: GetTimeEntryVariables, options?: ExecuteQueryOptions): QueryPromise<GetTimeEntryData, GetTimeEntryVariables>;

interface ListTimeEntriesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListTimeEntriesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListTimeEntriesData, undefined>;
  operationName: string;
}
export const listTimeEntriesRef: ListTimeEntriesRef;

export function listTimeEntries(options?: ExecuteQueryOptions): QueryPromise<ListTimeEntriesData, undefined>;
export function listTimeEntries(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListTimeEntriesData, undefined>;

interface CreateInvoiceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateInvoiceVariables): MutationRef<CreateInvoiceData, CreateInvoiceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateInvoiceVariables): MutationRef<CreateInvoiceData, CreateInvoiceVariables>;
  operationName: string;
}
export const createInvoiceRef: CreateInvoiceRef;

export function createInvoice(vars: CreateInvoiceVariables): MutationPromise<CreateInvoiceData, CreateInvoiceVariables>;
export function createInvoice(dc: DataConnect, vars: CreateInvoiceVariables): MutationPromise<CreateInvoiceData, CreateInvoiceVariables>;

interface CreateInvoiceLineRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateInvoiceLineVariables): MutationRef<CreateInvoiceLineData, CreateInvoiceLineVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateInvoiceLineVariables): MutationRef<CreateInvoiceLineData, CreateInvoiceLineVariables>;
  operationName: string;
}
export const createInvoiceLineRef: CreateInvoiceLineRef;

export function createInvoiceLine(vars: CreateInvoiceLineVariables): MutationPromise<CreateInvoiceLineData, CreateInvoiceLineVariables>;
export function createInvoiceLine(dc: DataConnect, vars: CreateInvoiceLineVariables): MutationPromise<CreateInvoiceLineData, CreateInvoiceLineVariables>;

interface UpdateInvoiceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateInvoiceVariables): MutationRef<UpdateInvoiceData, UpdateInvoiceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateInvoiceVariables): MutationRef<UpdateInvoiceData, UpdateInvoiceVariables>;
  operationName: string;
}
export const updateInvoiceRef: UpdateInvoiceRef;

export function updateInvoice(vars: UpdateInvoiceVariables): MutationPromise<UpdateInvoiceData, UpdateInvoiceVariables>;
export function updateInvoice(dc: DataConnect, vars: UpdateInvoiceVariables): MutationPromise<UpdateInvoiceData, UpdateInvoiceVariables>;

interface CreatePaymentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreatePaymentVariables): MutationRef<CreatePaymentData, CreatePaymentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreatePaymentVariables): MutationRef<CreatePaymentData, CreatePaymentVariables>;
  operationName: string;
}
export const createPaymentRef: CreatePaymentRef;

export function createPayment(vars: CreatePaymentVariables): MutationPromise<CreatePaymentData, CreatePaymentVariables>;
export function createPayment(dc: DataConnect, vars: CreatePaymentVariables): MutationPromise<CreatePaymentData, CreatePaymentVariables>;

interface DeleteInvoiceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteInvoiceVariables): MutationRef<DeleteInvoiceData, DeleteInvoiceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteInvoiceVariables): MutationRef<DeleteInvoiceData, DeleteInvoiceVariables>;
  operationName: string;
}
export const deleteInvoiceRef: DeleteInvoiceRef;

export function deleteInvoice(vars: DeleteInvoiceVariables): MutationPromise<DeleteInvoiceData, DeleteInvoiceVariables>;
export function deleteInvoice(dc: DataConnect, vars: DeleteInvoiceVariables): MutationPromise<DeleteInvoiceData, DeleteInvoiceVariables>;

interface GetInvoiceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetInvoiceVariables): QueryRef<GetInvoiceData, GetInvoiceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetInvoiceVariables): QueryRef<GetInvoiceData, GetInvoiceVariables>;
  operationName: string;
}
export const getInvoiceRef: GetInvoiceRef;

export function getInvoice(vars: GetInvoiceVariables, options?: ExecuteQueryOptions): QueryPromise<GetInvoiceData, GetInvoiceVariables>;
export function getInvoice(dc: DataConnect, vars: GetInvoiceVariables, options?: ExecuteQueryOptions): QueryPromise<GetInvoiceData, GetInvoiceVariables>;

interface ListInvoicesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListInvoicesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListInvoicesData, undefined>;
  operationName: string;
}
export const listInvoicesRef: ListInvoicesRef;

export function listInvoices(options?: ExecuteQueryOptions): QueryPromise<ListInvoicesData, undefined>;
export function listInvoices(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListInvoicesData, undefined>;

interface MyProjectsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<MyProjectsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<MyProjectsData, undefined>;
  operationName: string;
}
export const myProjectsRef: MyProjectsRef;

export function myProjects(options?: ExecuteQueryOptions): QueryPromise<MyProjectsData, undefined>;
export function myProjects(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<MyProjectsData, undefined>;

interface MyMilestonesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<MyMilestonesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<MyMilestonesData, undefined>;
  operationName: string;
}
export const myMilestonesRef: MyMilestonesRef;

export function myMilestones(options?: ExecuteQueryOptions): QueryPromise<MyMilestonesData, undefined>;
export function myMilestones(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<MyMilestonesData, undefined>;

interface MyInvoicesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<MyInvoicesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<MyInvoicesData, undefined>;
  operationName: string;
}
export const myInvoicesRef: MyInvoicesRef;

export function myInvoices(options?: ExecuteQueryOptions): QueryPromise<MyInvoicesData, undefined>;
export function myInvoices(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<MyInvoicesData, undefined>;

