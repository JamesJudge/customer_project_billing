import { CreateCustomerData, CreateCustomerVariables, UpdateCustomerData, UpdateCustomerVariables, DeleteCustomerData, DeleteCustomerVariables, CustomerDeleteEligibilityData, CustomerDeleteEligibilityVariables, GetCustomerData, GetCustomerVariables, GetCustomerByAuthIdData, GetCustomerByAuthIdVariables, ListCustomersData, CreateProjectData, CreateProjectVariables, UpdateProjectData, UpdateProjectVariables, DeleteProjectData, DeleteProjectVariables, GetProjectData, GetProjectVariables, ListProjectsData, CreateMilestoneData, CreateMilestoneVariables, UpdateMilestoneData, UpdateMilestoneVariables, DeleteMilestoneData, DeleteMilestoneVariables, GetMilestoneData, GetMilestoneVariables, ListMilestonesData, CreateTimeEntryData, CreateTimeEntryVariables, UpdateTimeEntryData, UpdateTimeEntryVariables, DeleteTimeEntryData, DeleteTimeEntryVariables, GetTimeEntryData, GetTimeEntryVariables, ListTimeEntriesData, CreateInvoiceData, CreateInvoiceVariables, CreateInvoiceLineData, CreateInvoiceLineVariables, UpdateInvoiceData, UpdateInvoiceVariables, CreatePaymentData, CreatePaymentVariables, DeleteInvoiceData, DeleteInvoiceVariables, GetInvoiceData, GetInvoiceVariables, ListInvoicesData, MyProjectsData, MyMilestonesData, MyInvoicesData } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateCustomer(options?: useDataConnectMutationOptions<CreateCustomerData, FirebaseError, CreateCustomerVariables>): UseDataConnectMutationResult<CreateCustomerData, CreateCustomerVariables>;
export function useCreateCustomer(dc: DataConnect, options?: useDataConnectMutationOptions<CreateCustomerData, FirebaseError, CreateCustomerVariables>): UseDataConnectMutationResult<CreateCustomerData, CreateCustomerVariables>;

export function useUpdateCustomer(options?: useDataConnectMutationOptions<UpdateCustomerData, FirebaseError, UpdateCustomerVariables>): UseDataConnectMutationResult<UpdateCustomerData, UpdateCustomerVariables>;
export function useUpdateCustomer(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateCustomerData, FirebaseError, UpdateCustomerVariables>): UseDataConnectMutationResult<UpdateCustomerData, UpdateCustomerVariables>;

export function useDeleteCustomer(options?: useDataConnectMutationOptions<DeleteCustomerData, FirebaseError, DeleteCustomerVariables>): UseDataConnectMutationResult<DeleteCustomerData, DeleteCustomerVariables>;
export function useDeleteCustomer(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteCustomerData, FirebaseError, DeleteCustomerVariables>): UseDataConnectMutationResult<DeleteCustomerData, DeleteCustomerVariables>;

export function useCustomerDeleteEligibility(vars: CustomerDeleteEligibilityVariables, options?: useDataConnectQueryOptions<CustomerDeleteEligibilityData>): UseDataConnectQueryResult<CustomerDeleteEligibilityData, CustomerDeleteEligibilityVariables>;
export function useCustomerDeleteEligibility(dc: DataConnect, vars: CustomerDeleteEligibilityVariables, options?: useDataConnectQueryOptions<CustomerDeleteEligibilityData>): UseDataConnectQueryResult<CustomerDeleteEligibilityData, CustomerDeleteEligibilityVariables>;

export function useGetCustomer(vars: GetCustomerVariables, options?: useDataConnectQueryOptions<GetCustomerData>): UseDataConnectQueryResult<GetCustomerData, GetCustomerVariables>;
export function useGetCustomer(dc: DataConnect, vars: GetCustomerVariables, options?: useDataConnectQueryOptions<GetCustomerData>): UseDataConnectQueryResult<GetCustomerData, GetCustomerVariables>;

export function useGetCustomerByAuthId(vars: GetCustomerByAuthIdVariables, options?: useDataConnectQueryOptions<GetCustomerByAuthIdData>): UseDataConnectQueryResult<GetCustomerByAuthIdData, GetCustomerByAuthIdVariables>;
export function useGetCustomerByAuthId(dc: DataConnect, vars: GetCustomerByAuthIdVariables, options?: useDataConnectQueryOptions<GetCustomerByAuthIdData>): UseDataConnectQueryResult<GetCustomerByAuthIdData, GetCustomerByAuthIdVariables>;

export function useListCustomers(options?: useDataConnectQueryOptions<ListCustomersData>): UseDataConnectQueryResult<ListCustomersData, undefined>;
export function useListCustomers(dc: DataConnect, options?: useDataConnectQueryOptions<ListCustomersData>): UseDataConnectQueryResult<ListCustomersData, undefined>;

export function useCreateProject(options?: useDataConnectMutationOptions<CreateProjectData, FirebaseError, CreateProjectVariables>): UseDataConnectMutationResult<CreateProjectData, CreateProjectVariables>;
export function useCreateProject(dc: DataConnect, options?: useDataConnectMutationOptions<CreateProjectData, FirebaseError, CreateProjectVariables>): UseDataConnectMutationResult<CreateProjectData, CreateProjectVariables>;

export function useUpdateProject(options?: useDataConnectMutationOptions<UpdateProjectData, FirebaseError, UpdateProjectVariables>): UseDataConnectMutationResult<UpdateProjectData, UpdateProjectVariables>;
export function useUpdateProject(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateProjectData, FirebaseError, UpdateProjectVariables>): UseDataConnectMutationResult<UpdateProjectData, UpdateProjectVariables>;

export function useDeleteProject(options?: useDataConnectMutationOptions<DeleteProjectData, FirebaseError, DeleteProjectVariables>): UseDataConnectMutationResult<DeleteProjectData, DeleteProjectVariables>;
export function useDeleteProject(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteProjectData, FirebaseError, DeleteProjectVariables>): UseDataConnectMutationResult<DeleteProjectData, DeleteProjectVariables>;

export function useGetProject(vars: GetProjectVariables, options?: useDataConnectQueryOptions<GetProjectData>): UseDataConnectQueryResult<GetProjectData, GetProjectVariables>;
export function useGetProject(dc: DataConnect, vars: GetProjectVariables, options?: useDataConnectQueryOptions<GetProjectData>): UseDataConnectQueryResult<GetProjectData, GetProjectVariables>;

export function useListProjects(options?: useDataConnectQueryOptions<ListProjectsData>): UseDataConnectQueryResult<ListProjectsData, undefined>;
export function useListProjects(dc: DataConnect, options?: useDataConnectQueryOptions<ListProjectsData>): UseDataConnectQueryResult<ListProjectsData, undefined>;

export function useCreateMilestone(options?: useDataConnectMutationOptions<CreateMilestoneData, FirebaseError, CreateMilestoneVariables>): UseDataConnectMutationResult<CreateMilestoneData, CreateMilestoneVariables>;
export function useCreateMilestone(dc: DataConnect, options?: useDataConnectMutationOptions<CreateMilestoneData, FirebaseError, CreateMilestoneVariables>): UseDataConnectMutationResult<CreateMilestoneData, CreateMilestoneVariables>;

export function useUpdateMilestone(options?: useDataConnectMutationOptions<UpdateMilestoneData, FirebaseError, UpdateMilestoneVariables>): UseDataConnectMutationResult<UpdateMilestoneData, UpdateMilestoneVariables>;
export function useUpdateMilestone(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateMilestoneData, FirebaseError, UpdateMilestoneVariables>): UseDataConnectMutationResult<UpdateMilestoneData, UpdateMilestoneVariables>;

export function useDeleteMilestone(options?: useDataConnectMutationOptions<DeleteMilestoneData, FirebaseError, DeleteMilestoneVariables>): UseDataConnectMutationResult<DeleteMilestoneData, DeleteMilestoneVariables>;
export function useDeleteMilestone(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteMilestoneData, FirebaseError, DeleteMilestoneVariables>): UseDataConnectMutationResult<DeleteMilestoneData, DeleteMilestoneVariables>;

export function useGetMilestone(vars: GetMilestoneVariables, options?: useDataConnectQueryOptions<GetMilestoneData>): UseDataConnectQueryResult<GetMilestoneData, GetMilestoneVariables>;
export function useGetMilestone(dc: DataConnect, vars: GetMilestoneVariables, options?: useDataConnectQueryOptions<GetMilestoneData>): UseDataConnectQueryResult<GetMilestoneData, GetMilestoneVariables>;

export function useListMilestones(options?: useDataConnectQueryOptions<ListMilestonesData>): UseDataConnectQueryResult<ListMilestonesData, undefined>;
export function useListMilestones(dc: DataConnect, options?: useDataConnectQueryOptions<ListMilestonesData>): UseDataConnectQueryResult<ListMilestonesData, undefined>;

export function useCreateTimeEntry(options?: useDataConnectMutationOptions<CreateTimeEntryData, FirebaseError, CreateTimeEntryVariables>): UseDataConnectMutationResult<CreateTimeEntryData, CreateTimeEntryVariables>;
export function useCreateTimeEntry(dc: DataConnect, options?: useDataConnectMutationOptions<CreateTimeEntryData, FirebaseError, CreateTimeEntryVariables>): UseDataConnectMutationResult<CreateTimeEntryData, CreateTimeEntryVariables>;

export function useUpdateTimeEntry(options?: useDataConnectMutationOptions<UpdateTimeEntryData, FirebaseError, UpdateTimeEntryVariables>): UseDataConnectMutationResult<UpdateTimeEntryData, UpdateTimeEntryVariables>;
export function useUpdateTimeEntry(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateTimeEntryData, FirebaseError, UpdateTimeEntryVariables>): UseDataConnectMutationResult<UpdateTimeEntryData, UpdateTimeEntryVariables>;

export function useDeleteTimeEntry(options?: useDataConnectMutationOptions<DeleteTimeEntryData, FirebaseError, DeleteTimeEntryVariables>): UseDataConnectMutationResult<DeleteTimeEntryData, DeleteTimeEntryVariables>;
export function useDeleteTimeEntry(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteTimeEntryData, FirebaseError, DeleteTimeEntryVariables>): UseDataConnectMutationResult<DeleteTimeEntryData, DeleteTimeEntryVariables>;

export function useGetTimeEntry(vars: GetTimeEntryVariables, options?: useDataConnectQueryOptions<GetTimeEntryData>): UseDataConnectQueryResult<GetTimeEntryData, GetTimeEntryVariables>;
export function useGetTimeEntry(dc: DataConnect, vars: GetTimeEntryVariables, options?: useDataConnectQueryOptions<GetTimeEntryData>): UseDataConnectQueryResult<GetTimeEntryData, GetTimeEntryVariables>;

export function useListTimeEntries(options?: useDataConnectQueryOptions<ListTimeEntriesData>): UseDataConnectQueryResult<ListTimeEntriesData, undefined>;
export function useListTimeEntries(dc: DataConnect, options?: useDataConnectQueryOptions<ListTimeEntriesData>): UseDataConnectQueryResult<ListTimeEntriesData, undefined>;

export function useCreateInvoice(options?: useDataConnectMutationOptions<CreateInvoiceData, FirebaseError, CreateInvoiceVariables>): UseDataConnectMutationResult<CreateInvoiceData, CreateInvoiceVariables>;
export function useCreateInvoice(dc: DataConnect, options?: useDataConnectMutationOptions<CreateInvoiceData, FirebaseError, CreateInvoiceVariables>): UseDataConnectMutationResult<CreateInvoiceData, CreateInvoiceVariables>;

export function useCreateInvoiceLine(options?: useDataConnectMutationOptions<CreateInvoiceLineData, FirebaseError, CreateInvoiceLineVariables>): UseDataConnectMutationResult<CreateInvoiceLineData, CreateInvoiceLineVariables>;
export function useCreateInvoiceLine(dc: DataConnect, options?: useDataConnectMutationOptions<CreateInvoiceLineData, FirebaseError, CreateInvoiceLineVariables>): UseDataConnectMutationResult<CreateInvoiceLineData, CreateInvoiceLineVariables>;

export function useUpdateInvoice(options?: useDataConnectMutationOptions<UpdateInvoiceData, FirebaseError, UpdateInvoiceVariables>): UseDataConnectMutationResult<UpdateInvoiceData, UpdateInvoiceVariables>;
export function useUpdateInvoice(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateInvoiceData, FirebaseError, UpdateInvoiceVariables>): UseDataConnectMutationResult<UpdateInvoiceData, UpdateInvoiceVariables>;

export function useCreatePayment(options?: useDataConnectMutationOptions<CreatePaymentData, FirebaseError, CreatePaymentVariables>): UseDataConnectMutationResult<CreatePaymentData, CreatePaymentVariables>;
export function useCreatePayment(dc: DataConnect, options?: useDataConnectMutationOptions<CreatePaymentData, FirebaseError, CreatePaymentVariables>): UseDataConnectMutationResult<CreatePaymentData, CreatePaymentVariables>;

export function useDeleteInvoice(options?: useDataConnectMutationOptions<DeleteInvoiceData, FirebaseError, DeleteInvoiceVariables>): UseDataConnectMutationResult<DeleteInvoiceData, DeleteInvoiceVariables>;
export function useDeleteInvoice(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteInvoiceData, FirebaseError, DeleteInvoiceVariables>): UseDataConnectMutationResult<DeleteInvoiceData, DeleteInvoiceVariables>;

export function useGetInvoice(vars: GetInvoiceVariables, options?: useDataConnectQueryOptions<GetInvoiceData>): UseDataConnectQueryResult<GetInvoiceData, GetInvoiceVariables>;
export function useGetInvoice(dc: DataConnect, vars: GetInvoiceVariables, options?: useDataConnectQueryOptions<GetInvoiceData>): UseDataConnectQueryResult<GetInvoiceData, GetInvoiceVariables>;

export function useListInvoices(options?: useDataConnectQueryOptions<ListInvoicesData>): UseDataConnectQueryResult<ListInvoicesData, undefined>;
export function useListInvoices(dc: DataConnect, options?: useDataConnectQueryOptions<ListInvoicesData>): UseDataConnectQueryResult<ListInvoicesData, undefined>;

export function useMyProjects(options?: useDataConnectQueryOptions<MyProjectsData>): UseDataConnectQueryResult<MyProjectsData, undefined>;
export function useMyProjects(dc: DataConnect, options?: useDataConnectQueryOptions<MyProjectsData>): UseDataConnectQueryResult<MyProjectsData, undefined>;

export function useMyMilestones(options?: useDataConnectQueryOptions<MyMilestonesData>): UseDataConnectQueryResult<MyMilestonesData, undefined>;
export function useMyMilestones(dc: DataConnect, options?: useDataConnectQueryOptions<MyMilestonesData>): UseDataConnectQueryResult<MyMilestonesData, undefined>;

export function useMyInvoices(options?: useDataConnectQueryOptions<MyInvoicesData>): UseDataConnectQueryResult<MyInvoicesData, undefined>;
export function useMyInvoices(dc: DataConnect, options?: useDataConnectQueryOptions<MyInvoicesData>): UseDataConnectQueryResult<MyInvoicesData, undefined>;
