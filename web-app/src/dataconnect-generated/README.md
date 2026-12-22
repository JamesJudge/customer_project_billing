# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*CustomerDeleteEligibility*](#customerdeleteeligibility)
  - [*GetCustomer*](#getcustomer)
  - [*GetCustomerByAuthId*](#getcustomerbyauthid)
  - [*ListCustomers*](#listcustomers)
  - [*GetProject*](#getproject)
  - [*ListProjects*](#listprojects)
  - [*GetMilestone*](#getmilestone)
  - [*ListMilestones*](#listmilestones)
  - [*GetTimeEntry*](#gettimeentry)
  - [*ListTimeEntries*](#listtimeentries)
  - [*GetInvoice*](#getinvoice)
  - [*ListInvoices*](#listinvoices)
  - [*MyProjects*](#myprojects)
  - [*MyMilestones*](#mymilestones)
  - [*MyInvoices*](#myinvoices)
- [**Mutations**](#mutations)
  - [*CreateCustomer*](#createcustomer)
  - [*UpdateCustomer*](#updatecustomer)
  - [*DeleteCustomer*](#deletecustomer)
  - [*CreateProject*](#createproject)
  - [*UpdateProject*](#updateproject)
  - [*DeleteProject*](#deleteproject)
  - [*CreateMilestone*](#createmilestone)
  - [*UpdateMilestone*](#updatemilestone)
  - [*DeleteMilestone*](#deletemilestone)
  - [*CreateTimeEntry*](#createtimeentry)
  - [*UpdateTimeEntry*](#updatetimeentry)
  - [*DeleteTimeEntry*](#deletetimeentry)
  - [*CreateInvoice*](#createinvoice)
  - [*CreateInvoiceLine*](#createinvoiceline)
  - [*UpdateInvoice*](#updateinvoice)
  - [*CreatePayment*](#createpayment)
  - [*DeleteInvoice*](#deleteinvoice)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## CustomerDeleteEligibility
You can execute the `CustomerDeleteEligibility` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
customerDeleteEligibility(vars: CustomerDeleteEligibilityVariables, options?: ExecuteQueryOptions): QueryPromise<CustomerDeleteEligibilityData, CustomerDeleteEligibilityVariables>;

interface CustomerDeleteEligibilityRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CustomerDeleteEligibilityVariables): QueryRef<CustomerDeleteEligibilityData, CustomerDeleteEligibilityVariables>;
}
export const customerDeleteEligibilityRef: CustomerDeleteEligibilityRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
customerDeleteEligibility(dc: DataConnect, vars: CustomerDeleteEligibilityVariables, options?: ExecuteQueryOptions): QueryPromise<CustomerDeleteEligibilityData, CustomerDeleteEligibilityVariables>;

interface CustomerDeleteEligibilityRef {
  ...
  (dc: DataConnect, vars: CustomerDeleteEligibilityVariables): QueryRef<CustomerDeleteEligibilityData, CustomerDeleteEligibilityVariables>;
}
export const customerDeleteEligibilityRef: CustomerDeleteEligibilityRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the customerDeleteEligibilityRef:
```typescript
const name = customerDeleteEligibilityRef.operationName;
console.log(name);
```

### Variables
The `CustomerDeleteEligibility` query requires an argument of type `CustomerDeleteEligibilityVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CustomerDeleteEligibilityVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `CustomerDeleteEligibility` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CustomerDeleteEligibilityData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `CustomerDeleteEligibility`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, customerDeleteEligibility, CustomerDeleteEligibilityVariables } from '@dataconnect/generated';

// The `CustomerDeleteEligibility` query requires an argument of type `CustomerDeleteEligibilityVariables`:
const customerDeleteEligibilityVars: CustomerDeleteEligibilityVariables = {
  id: ..., 
};

// Call the `customerDeleteEligibility()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await customerDeleteEligibility(customerDeleteEligibilityVars);
// Variables can be defined inline as well.
const { data } = await customerDeleteEligibility({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await customerDeleteEligibility(dataConnect, customerDeleteEligibilityVars);

console.log(data.customer);
console.log(data.projects);
console.log(data.invoices);

// Or, you can use the `Promise` API.
customerDeleteEligibility(customerDeleteEligibilityVars).then((response) => {
  const data = response.data;
  console.log(data.customer);
  console.log(data.projects);
  console.log(data.invoices);
});
```

### Using `CustomerDeleteEligibility`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, customerDeleteEligibilityRef, CustomerDeleteEligibilityVariables } from '@dataconnect/generated';

// The `CustomerDeleteEligibility` query requires an argument of type `CustomerDeleteEligibilityVariables`:
const customerDeleteEligibilityVars: CustomerDeleteEligibilityVariables = {
  id: ..., 
};

// Call the `customerDeleteEligibilityRef()` function to get a reference to the query.
const ref = customerDeleteEligibilityRef(customerDeleteEligibilityVars);
// Variables can be defined inline as well.
const ref = customerDeleteEligibilityRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = customerDeleteEligibilityRef(dataConnect, customerDeleteEligibilityVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.customer);
console.log(data.projects);
console.log(data.invoices);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.customer);
  console.log(data.projects);
  console.log(data.invoices);
});
```

## GetCustomer
You can execute the `GetCustomer` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getCustomer(vars: GetCustomerVariables, options?: ExecuteQueryOptions): QueryPromise<GetCustomerData, GetCustomerVariables>;

interface GetCustomerRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetCustomerVariables): QueryRef<GetCustomerData, GetCustomerVariables>;
}
export const getCustomerRef: GetCustomerRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getCustomer(dc: DataConnect, vars: GetCustomerVariables, options?: ExecuteQueryOptions): QueryPromise<GetCustomerData, GetCustomerVariables>;

interface GetCustomerRef {
  ...
  (dc: DataConnect, vars: GetCustomerVariables): QueryRef<GetCustomerData, GetCustomerVariables>;
}
export const getCustomerRef: GetCustomerRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getCustomerRef:
```typescript
const name = getCustomerRef.operationName;
console.log(name);
```

### Variables
The `GetCustomer` query requires an argument of type `GetCustomerVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetCustomerVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetCustomer` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetCustomerData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetCustomerData {
  customer?: {
    name: string;
    email: string;
    authId: string;
  };
}
```
### Using `GetCustomer`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getCustomer, GetCustomerVariables } from '@dataconnect/generated';

// The `GetCustomer` query requires an argument of type `GetCustomerVariables`:
const getCustomerVars: GetCustomerVariables = {
  id: ..., 
};

// Call the `getCustomer()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getCustomer(getCustomerVars);
// Variables can be defined inline as well.
const { data } = await getCustomer({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getCustomer(dataConnect, getCustomerVars);

console.log(data.customer);

// Or, you can use the `Promise` API.
getCustomer(getCustomerVars).then((response) => {
  const data = response.data;
  console.log(data.customer);
});
```

### Using `GetCustomer`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getCustomerRef, GetCustomerVariables } from '@dataconnect/generated';

// The `GetCustomer` query requires an argument of type `GetCustomerVariables`:
const getCustomerVars: GetCustomerVariables = {
  id: ..., 
};

// Call the `getCustomerRef()` function to get a reference to the query.
const ref = getCustomerRef(getCustomerVars);
// Variables can be defined inline as well.
const ref = getCustomerRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getCustomerRef(dataConnect, getCustomerVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.customer);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.customer);
});
```

## GetCustomerByAuthId
You can execute the `GetCustomerByAuthId` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getCustomerByAuthId(vars: GetCustomerByAuthIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetCustomerByAuthIdData, GetCustomerByAuthIdVariables>;

interface GetCustomerByAuthIdRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetCustomerByAuthIdVariables): QueryRef<GetCustomerByAuthIdData, GetCustomerByAuthIdVariables>;
}
export const getCustomerByAuthIdRef: GetCustomerByAuthIdRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getCustomerByAuthId(dc: DataConnect, vars: GetCustomerByAuthIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetCustomerByAuthIdData, GetCustomerByAuthIdVariables>;

interface GetCustomerByAuthIdRef {
  ...
  (dc: DataConnect, vars: GetCustomerByAuthIdVariables): QueryRef<GetCustomerByAuthIdData, GetCustomerByAuthIdVariables>;
}
export const getCustomerByAuthIdRef: GetCustomerByAuthIdRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getCustomerByAuthIdRef:
```typescript
const name = getCustomerByAuthIdRef.operationName;
console.log(name);
```

### Variables
The `GetCustomerByAuthId` query requires an argument of type `GetCustomerByAuthIdVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetCustomerByAuthIdVariables {
  authId: string;
}
```
### Return Type
Recall that executing the `GetCustomerByAuthId` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetCustomerByAuthIdData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetCustomerByAuthIdData {
  customers: ({
    id: UUIDString;
    name: string;
    email: string;
  } & Customer_Key)[];
}
```
### Using `GetCustomerByAuthId`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getCustomerByAuthId, GetCustomerByAuthIdVariables } from '@dataconnect/generated';

// The `GetCustomerByAuthId` query requires an argument of type `GetCustomerByAuthIdVariables`:
const getCustomerByAuthIdVars: GetCustomerByAuthIdVariables = {
  authId: ..., 
};

// Call the `getCustomerByAuthId()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getCustomerByAuthId(getCustomerByAuthIdVars);
// Variables can be defined inline as well.
const { data } = await getCustomerByAuthId({ authId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getCustomerByAuthId(dataConnect, getCustomerByAuthIdVars);

console.log(data.customers);

// Or, you can use the `Promise` API.
getCustomerByAuthId(getCustomerByAuthIdVars).then((response) => {
  const data = response.data;
  console.log(data.customers);
});
```

### Using `GetCustomerByAuthId`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getCustomerByAuthIdRef, GetCustomerByAuthIdVariables } from '@dataconnect/generated';

// The `GetCustomerByAuthId` query requires an argument of type `GetCustomerByAuthIdVariables`:
const getCustomerByAuthIdVars: GetCustomerByAuthIdVariables = {
  authId: ..., 
};

// Call the `getCustomerByAuthIdRef()` function to get a reference to the query.
const ref = getCustomerByAuthIdRef(getCustomerByAuthIdVars);
// Variables can be defined inline as well.
const ref = getCustomerByAuthIdRef({ authId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getCustomerByAuthIdRef(dataConnect, getCustomerByAuthIdVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.customers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.customers);
});
```

## ListCustomers
You can execute the `ListCustomers` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listCustomers(options?: ExecuteQueryOptions): QueryPromise<ListCustomersData, undefined>;

interface ListCustomersRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListCustomersData, undefined>;
}
export const listCustomersRef: ListCustomersRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listCustomers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListCustomersData, undefined>;

interface ListCustomersRef {
  ...
  (dc: DataConnect): QueryRef<ListCustomersData, undefined>;
}
export const listCustomersRef: ListCustomersRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listCustomersRef:
```typescript
const name = listCustomersRef.operationName;
console.log(name);
```

### Variables
The `ListCustomers` query has no variables.
### Return Type
Recall that executing the `ListCustomers` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListCustomersData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListCustomers`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listCustomers } from '@dataconnect/generated';


// Call the `listCustomers()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listCustomers();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listCustomers(dataConnect);

console.log(data.customers);

// Or, you can use the `Promise` API.
listCustomers().then((response) => {
  const data = response.data;
  console.log(data.customers);
});
```

### Using `ListCustomers`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listCustomersRef } from '@dataconnect/generated';


// Call the `listCustomersRef()` function to get a reference to the query.
const ref = listCustomersRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listCustomersRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.customers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.customers);
});
```

## GetProject
You can execute the `GetProject` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getProject(vars: GetProjectVariables, options?: ExecuteQueryOptions): QueryPromise<GetProjectData, GetProjectVariables>;

interface GetProjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetProjectVariables): QueryRef<GetProjectData, GetProjectVariables>;
}
export const getProjectRef: GetProjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getProject(dc: DataConnect, vars: GetProjectVariables, options?: ExecuteQueryOptions): QueryPromise<GetProjectData, GetProjectVariables>;

interface GetProjectRef {
  ...
  (dc: DataConnect, vars: GetProjectVariables): QueryRef<GetProjectData, GetProjectVariables>;
}
export const getProjectRef: GetProjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getProjectRef:
```typescript
const name = getProjectRef.operationName;
console.log(name);
```

### Variables
The `GetProject` query requires an argument of type `GetProjectVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetProjectVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetProject` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetProjectData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetProjectData {
  project?: {
    title: string;
    status: string;
    customer: {
      name: string;
    };
  };
}
```
### Using `GetProject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getProject, GetProjectVariables } from '@dataconnect/generated';

// The `GetProject` query requires an argument of type `GetProjectVariables`:
const getProjectVars: GetProjectVariables = {
  id: ..., 
};

// Call the `getProject()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getProject(getProjectVars);
// Variables can be defined inline as well.
const { data } = await getProject({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getProject(dataConnect, getProjectVars);

console.log(data.project);

// Or, you can use the `Promise` API.
getProject(getProjectVars).then((response) => {
  const data = response.data;
  console.log(data.project);
});
```

### Using `GetProject`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getProjectRef, GetProjectVariables } from '@dataconnect/generated';

// The `GetProject` query requires an argument of type `GetProjectVariables`:
const getProjectVars: GetProjectVariables = {
  id: ..., 
};

// Call the `getProjectRef()` function to get a reference to the query.
const ref = getProjectRef(getProjectVars);
// Variables can be defined inline as well.
const ref = getProjectRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getProjectRef(dataConnect, getProjectVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.project);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.project);
});
```

## ListProjects
You can execute the `ListProjects` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listProjects(options?: ExecuteQueryOptions): QueryPromise<ListProjectsData, undefined>;

interface ListProjectsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListProjectsData, undefined>;
}
export const listProjectsRef: ListProjectsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listProjects(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListProjectsData, undefined>;

interface ListProjectsRef {
  ...
  (dc: DataConnect): QueryRef<ListProjectsData, undefined>;
}
export const listProjectsRef: ListProjectsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listProjectsRef:
```typescript
const name = listProjectsRef.operationName;
console.log(name);
```

### Variables
The `ListProjects` query has no variables.
### Return Type
Recall that executing the `ListProjects` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListProjectsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListProjects`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listProjects } from '@dataconnect/generated';


// Call the `listProjects()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listProjects();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listProjects(dataConnect);

console.log(data.projects);

// Or, you can use the `Promise` API.
listProjects().then((response) => {
  const data = response.data;
  console.log(data.projects);
});
```

### Using `ListProjects`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listProjectsRef } from '@dataconnect/generated';


// Call the `listProjectsRef()` function to get a reference to the query.
const ref = listProjectsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listProjectsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.projects);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.projects);
});
```

## GetMilestone
You can execute the `GetMilestone` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getMilestone(vars: GetMilestoneVariables, options?: ExecuteQueryOptions): QueryPromise<GetMilestoneData, GetMilestoneVariables>;

interface GetMilestoneRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetMilestoneVariables): QueryRef<GetMilestoneData, GetMilestoneVariables>;
}
export const getMilestoneRef: GetMilestoneRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getMilestone(dc: DataConnect, vars: GetMilestoneVariables, options?: ExecuteQueryOptions): QueryPromise<GetMilestoneData, GetMilestoneVariables>;

interface GetMilestoneRef {
  ...
  (dc: DataConnect, vars: GetMilestoneVariables): QueryRef<GetMilestoneData, GetMilestoneVariables>;
}
export const getMilestoneRef: GetMilestoneRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getMilestoneRef:
```typescript
const name = getMilestoneRef.operationName;
console.log(name);
```

### Variables
The `GetMilestone` query requires an argument of type `GetMilestoneVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetMilestoneVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetMilestone` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetMilestoneData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetMilestoneData {
  milestone?: {
    title: string;
    dueDate: DateString;
    status: string;
  };
}
```
### Using `GetMilestone`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getMilestone, GetMilestoneVariables } from '@dataconnect/generated';

// The `GetMilestone` query requires an argument of type `GetMilestoneVariables`:
const getMilestoneVars: GetMilestoneVariables = {
  id: ..., 
};

// Call the `getMilestone()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getMilestone(getMilestoneVars);
// Variables can be defined inline as well.
const { data } = await getMilestone({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getMilestone(dataConnect, getMilestoneVars);

console.log(data.milestone);

// Or, you can use the `Promise` API.
getMilestone(getMilestoneVars).then((response) => {
  const data = response.data;
  console.log(data.milestone);
});
```

### Using `GetMilestone`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getMilestoneRef, GetMilestoneVariables } from '@dataconnect/generated';

// The `GetMilestone` query requires an argument of type `GetMilestoneVariables`:
const getMilestoneVars: GetMilestoneVariables = {
  id: ..., 
};

// Call the `getMilestoneRef()` function to get a reference to the query.
const ref = getMilestoneRef(getMilestoneVars);
// Variables can be defined inline as well.
const ref = getMilestoneRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getMilestoneRef(dataConnect, getMilestoneVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.milestone);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.milestone);
});
```

## ListMilestones
You can execute the `ListMilestones` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listMilestones(options?: ExecuteQueryOptions): QueryPromise<ListMilestonesData, undefined>;

interface ListMilestonesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMilestonesData, undefined>;
}
export const listMilestonesRef: ListMilestonesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listMilestones(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMilestonesData, undefined>;

interface ListMilestonesRef {
  ...
  (dc: DataConnect): QueryRef<ListMilestonesData, undefined>;
}
export const listMilestonesRef: ListMilestonesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listMilestonesRef:
```typescript
const name = listMilestonesRef.operationName;
console.log(name);
```

### Variables
The `ListMilestones` query has no variables.
### Return Type
Recall that executing the `ListMilestones` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListMilestonesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListMilestones`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listMilestones } from '@dataconnect/generated';


// Call the `listMilestones()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listMilestones();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listMilestones(dataConnect);

console.log(data.milestones);

// Or, you can use the `Promise` API.
listMilestones().then((response) => {
  const data = response.data;
  console.log(data.milestones);
});
```

### Using `ListMilestones`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listMilestonesRef } from '@dataconnect/generated';


// Call the `listMilestonesRef()` function to get a reference to the query.
const ref = listMilestonesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listMilestonesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.milestones);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.milestones);
});
```

## GetTimeEntry
You can execute the `GetTimeEntry` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getTimeEntry(vars: GetTimeEntryVariables, options?: ExecuteQueryOptions): QueryPromise<GetTimeEntryData, GetTimeEntryVariables>;

interface GetTimeEntryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTimeEntryVariables): QueryRef<GetTimeEntryData, GetTimeEntryVariables>;
}
export const getTimeEntryRef: GetTimeEntryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getTimeEntry(dc: DataConnect, vars: GetTimeEntryVariables, options?: ExecuteQueryOptions): QueryPromise<GetTimeEntryData, GetTimeEntryVariables>;

interface GetTimeEntryRef {
  ...
  (dc: DataConnect, vars: GetTimeEntryVariables): QueryRef<GetTimeEntryData, GetTimeEntryVariables>;
}
export const getTimeEntryRef: GetTimeEntryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getTimeEntryRef:
```typescript
const name = getTimeEntryRef.operationName;
console.log(name);
```

### Variables
The `GetTimeEntry` query requires an argument of type `GetTimeEntryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetTimeEntryVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetTimeEntry` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetTimeEntryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetTimeEntryData {
  timeEntry?: {
    hours: number;
    date: DateString;
    workDescription: string;
  };
}
```
### Using `GetTimeEntry`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getTimeEntry, GetTimeEntryVariables } from '@dataconnect/generated';

// The `GetTimeEntry` query requires an argument of type `GetTimeEntryVariables`:
const getTimeEntryVars: GetTimeEntryVariables = {
  id: ..., 
};

// Call the `getTimeEntry()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getTimeEntry(getTimeEntryVars);
// Variables can be defined inline as well.
const { data } = await getTimeEntry({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getTimeEntry(dataConnect, getTimeEntryVars);

console.log(data.timeEntry);

// Or, you can use the `Promise` API.
getTimeEntry(getTimeEntryVars).then((response) => {
  const data = response.data;
  console.log(data.timeEntry);
});
```

### Using `GetTimeEntry`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getTimeEntryRef, GetTimeEntryVariables } from '@dataconnect/generated';

// The `GetTimeEntry` query requires an argument of type `GetTimeEntryVariables`:
const getTimeEntryVars: GetTimeEntryVariables = {
  id: ..., 
};

// Call the `getTimeEntryRef()` function to get a reference to the query.
const ref = getTimeEntryRef(getTimeEntryVars);
// Variables can be defined inline as well.
const ref = getTimeEntryRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getTimeEntryRef(dataConnect, getTimeEntryVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.timeEntry);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.timeEntry);
});
```

## ListTimeEntries
You can execute the `ListTimeEntries` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listTimeEntries(options?: ExecuteQueryOptions): QueryPromise<ListTimeEntriesData, undefined>;

interface ListTimeEntriesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListTimeEntriesData, undefined>;
}
export const listTimeEntriesRef: ListTimeEntriesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listTimeEntries(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListTimeEntriesData, undefined>;

interface ListTimeEntriesRef {
  ...
  (dc: DataConnect): QueryRef<ListTimeEntriesData, undefined>;
}
export const listTimeEntriesRef: ListTimeEntriesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listTimeEntriesRef:
```typescript
const name = listTimeEntriesRef.operationName;
console.log(name);
```

### Variables
The `ListTimeEntries` query has no variables.
### Return Type
Recall that executing the `ListTimeEntries` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListTimeEntriesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListTimeEntries`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listTimeEntries } from '@dataconnect/generated';


// Call the `listTimeEntries()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listTimeEntries();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listTimeEntries(dataConnect);

console.log(data.timeEntries);

// Or, you can use the `Promise` API.
listTimeEntries().then((response) => {
  const data = response.data;
  console.log(data.timeEntries);
});
```

### Using `ListTimeEntries`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listTimeEntriesRef } from '@dataconnect/generated';


// Call the `listTimeEntriesRef()` function to get a reference to the query.
const ref = listTimeEntriesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listTimeEntriesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.timeEntries);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.timeEntries);
});
```

## GetInvoice
You can execute the `GetInvoice` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getInvoice(vars: GetInvoiceVariables, options?: ExecuteQueryOptions): QueryPromise<GetInvoiceData, GetInvoiceVariables>;

interface GetInvoiceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetInvoiceVariables): QueryRef<GetInvoiceData, GetInvoiceVariables>;
}
export const getInvoiceRef: GetInvoiceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getInvoice(dc: DataConnect, vars: GetInvoiceVariables, options?: ExecuteQueryOptions): QueryPromise<GetInvoiceData, GetInvoiceVariables>;

interface GetInvoiceRef {
  ...
  (dc: DataConnect, vars: GetInvoiceVariables): QueryRef<GetInvoiceData, GetInvoiceVariables>;
}
export const getInvoiceRef: GetInvoiceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getInvoiceRef:
```typescript
const name = getInvoiceRef.operationName;
console.log(name);
```

### Variables
The `GetInvoice` query requires an argument of type `GetInvoiceVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetInvoiceVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetInvoice` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetInvoiceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetInvoice`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getInvoice, GetInvoiceVariables } from '@dataconnect/generated';

// The `GetInvoice` query requires an argument of type `GetInvoiceVariables`:
const getInvoiceVars: GetInvoiceVariables = {
  id: ..., 
};

// Call the `getInvoice()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getInvoice(getInvoiceVars);
// Variables can be defined inline as well.
const { data } = await getInvoice({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getInvoice(dataConnect, getInvoiceVars);

console.log(data.invoice);

// Or, you can use the `Promise` API.
getInvoice(getInvoiceVars).then((response) => {
  const data = response.data;
  console.log(data.invoice);
});
```

### Using `GetInvoice`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getInvoiceRef, GetInvoiceVariables } from '@dataconnect/generated';

// The `GetInvoice` query requires an argument of type `GetInvoiceVariables`:
const getInvoiceVars: GetInvoiceVariables = {
  id: ..., 
};

// Call the `getInvoiceRef()` function to get a reference to the query.
const ref = getInvoiceRef(getInvoiceVars);
// Variables can be defined inline as well.
const ref = getInvoiceRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getInvoiceRef(dataConnect, getInvoiceVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.invoice);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.invoice);
});
```

## ListInvoices
You can execute the `ListInvoices` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listInvoices(options?: ExecuteQueryOptions): QueryPromise<ListInvoicesData, undefined>;

interface ListInvoicesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListInvoicesData, undefined>;
}
export const listInvoicesRef: ListInvoicesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listInvoices(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListInvoicesData, undefined>;

interface ListInvoicesRef {
  ...
  (dc: DataConnect): QueryRef<ListInvoicesData, undefined>;
}
export const listInvoicesRef: ListInvoicesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listInvoicesRef:
```typescript
const name = listInvoicesRef.operationName;
console.log(name);
```

### Variables
The `ListInvoices` query has no variables.
### Return Type
Recall that executing the `ListInvoices` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListInvoicesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListInvoices`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listInvoices } from '@dataconnect/generated';


// Call the `listInvoices()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listInvoices();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listInvoices(dataConnect);

console.log(data.invoices);

// Or, you can use the `Promise` API.
listInvoices().then((response) => {
  const data = response.data;
  console.log(data.invoices);
});
```

### Using `ListInvoices`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listInvoicesRef } from '@dataconnect/generated';


// Call the `listInvoicesRef()` function to get a reference to the query.
const ref = listInvoicesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listInvoicesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.invoices);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.invoices);
});
```

## MyProjects
You can execute the `MyProjects` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
myProjects(options?: ExecuteQueryOptions): QueryPromise<MyProjectsData, undefined>;

interface MyProjectsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<MyProjectsData, undefined>;
}
export const myProjectsRef: MyProjectsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
myProjects(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<MyProjectsData, undefined>;

interface MyProjectsRef {
  ...
  (dc: DataConnect): QueryRef<MyProjectsData, undefined>;
}
export const myProjectsRef: MyProjectsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the myProjectsRef:
```typescript
const name = myProjectsRef.operationName;
console.log(name);
```

### Variables
The `MyProjects` query has no variables.
### Return Type
Recall that executing the `MyProjects` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MyProjectsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `MyProjects`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, myProjects } from '@dataconnect/generated';


// Call the `myProjects()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await myProjects();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await myProjects(dataConnect);

console.log(data.projects);

// Or, you can use the `Promise` API.
myProjects().then((response) => {
  const data = response.data;
  console.log(data.projects);
});
```

### Using `MyProjects`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, myProjectsRef } from '@dataconnect/generated';


// Call the `myProjectsRef()` function to get a reference to the query.
const ref = myProjectsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = myProjectsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.projects);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.projects);
});
```

## MyMilestones
You can execute the `MyMilestones` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
myMilestones(options?: ExecuteQueryOptions): QueryPromise<MyMilestonesData, undefined>;

interface MyMilestonesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<MyMilestonesData, undefined>;
}
export const myMilestonesRef: MyMilestonesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
myMilestones(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<MyMilestonesData, undefined>;

interface MyMilestonesRef {
  ...
  (dc: DataConnect): QueryRef<MyMilestonesData, undefined>;
}
export const myMilestonesRef: MyMilestonesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the myMilestonesRef:
```typescript
const name = myMilestonesRef.operationName;
console.log(name);
```

### Variables
The `MyMilestones` query has no variables.
### Return Type
Recall that executing the `MyMilestones` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MyMilestonesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `MyMilestones`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, myMilestones } from '@dataconnect/generated';


// Call the `myMilestones()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await myMilestones();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await myMilestones(dataConnect);

console.log(data.milestones);

// Or, you can use the `Promise` API.
myMilestones().then((response) => {
  const data = response.data;
  console.log(data.milestones);
});
```

### Using `MyMilestones`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, myMilestonesRef } from '@dataconnect/generated';


// Call the `myMilestonesRef()` function to get a reference to the query.
const ref = myMilestonesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = myMilestonesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.milestones);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.milestones);
});
```

## MyInvoices
You can execute the `MyInvoices` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
myInvoices(options?: ExecuteQueryOptions): QueryPromise<MyInvoicesData, undefined>;

interface MyInvoicesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<MyInvoicesData, undefined>;
}
export const myInvoicesRef: MyInvoicesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
myInvoices(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<MyInvoicesData, undefined>;

interface MyInvoicesRef {
  ...
  (dc: DataConnect): QueryRef<MyInvoicesData, undefined>;
}
export const myInvoicesRef: MyInvoicesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the myInvoicesRef:
```typescript
const name = myInvoicesRef.operationName;
console.log(name);
```

### Variables
The `MyInvoices` query has no variables.
### Return Type
Recall that executing the `MyInvoices` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MyInvoicesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `MyInvoices`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, myInvoices } from '@dataconnect/generated';


// Call the `myInvoices()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await myInvoices();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await myInvoices(dataConnect);

console.log(data.invoices);

// Or, you can use the `Promise` API.
myInvoices().then((response) => {
  const data = response.data;
  console.log(data.invoices);
});
```

### Using `MyInvoices`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, myInvoicesRef } from '@dataconnect/generated';


// Call the `myInvoicesRef()` function to get a reference to the query.
const ref = myInvoicesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = myInvoicesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.invoices);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.invoices);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateCustomer
You can execute the `CreateCustomer` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createCustomer(vars: CreateCustomerVariables): MutationPromise<CreateCustomerData, CreateCustomerVariables>;

interface CreateCustomerRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateCustomerVariables): MutationRef<CreateCustomerData, CreateCustomerVariables>;
}
export const createCustomerRef: CreateCustomerRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createCustomer(dc: DataConnect, vars: CreateCustomerVariables): MutationPromise<CreateCustomerData, CreateCustomerVariables>;

interface CreateCustomerRef {
  ...
  (dc: DataConnect, vars: CreateCustomerVariables): MutationRef<CreateCustomerData, CreateCustomerVariables>;
}
export const createCustomerRef: CreateCustomerRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createCustomerRef:
```typescript
const name = createCustomerRef.operationName;
console.log(name);
```

### Variables
The `CreateCustomer` mutation requires an argument of type `CreateCustomerVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateCustomerVariables {
  name: string;
  email: string;
  authId: string;
  phoneNumber?: string | null;
  companyName?: string | null;
}
```
### Return Type
Recall that executing the `CreateCustomer` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateCustomerData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateCustomerData {
  customer_insert: Customer_Key;
}
```
### Using `CreateCustomer`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createCustomer, CreateCustomerVariables } from '@dataconnect/generated';

// The `CreateCustomer` mutation requires an argument of type `CreateCustomerVariables`:
const createCustomerVars: CreateCustomerVariables = {
  name: ..., 
  email: ..., 
  authId: ..., 
  phoneNumber: ..., // optional
  companyName: ..., // optional
};

// Call the `createCustomer()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createCustomer(createCustomerVars);
// Variables can be defined inline as well.
const { data } = await createCustomer({ name: ..., email: ..., authId: ..., phoneNumber: ..., companyName: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createCustomer(dataConnect, createCustomerVars);

console.log(data.customer_insert);

// Or, you can use the `Promise` API.
createCustomer(createCustomerVars).then((response) => {
  const data = response.data;
  console.log(data.customer_insert);
});
```

### Using `CreateCustomer`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createCustomerRef, CreateCustomerVariables } from '@dataconnect/generated';

// The `CreateCustomer` mutation requires an argument of type `CreateCustomerVariables`:
const createCustomerVars: CreateCustomerVariables = {
  name: ..., 
  email: ..., 
  authId: ..., 
  phoneNumber: ..., // optional
  companyName: ..., // optional
};

// Call the `createCustomerRef()` function to get a reference to the mutation.
const ref = createCustomerRef(createCustomerVars);
// Variables can be defined inline as well.
const ref = createCustomerRef({ name: ..., email: ..., authId: ..., phoneNumber: ..., companyName: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createCustomerRef(dataConnect, createCustomerVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.customer_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.customer_insert);
});
```

## UpdateCustomer
You can execute the `UpdateCustomer` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateCustomer(vars: UpdateCustomerVariables): MutationPromise<UpdateCustomerData, UpdateCustomerVariables>;

interface UpdateCustomerRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateCustomerVariables): MutationRef<UpdateCustomerData, UpdateCustomerVariables>;
}
export const updateCustomerRef: UpdateCustomerRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateCustomer(dc: DataConnect, vars: UpdateCustomerVariables): MutationPromise<UpdateCustomerData, UpdateCustomerVariables>;

interface UpdateCustomerRef {
  ...
  (dc: DataConnect, vars: UpdateCustomerVariables): MutationRef<UpdateCustomerData, UpdateCustomerVariables>;
}
export const updateCustomerRef: UpdateCustomerRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateCustomerRef:
```typescript
const name = updateCustomerRef.operationName;
console.log(name);
```

### Variables
The `UpdateCustomer` mutation requires an argument of type `UpdateCustomerVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateCustomerVariables {
  id: UUIDString;
  name?: string | null;
  email?: string | null;
  authId?: string | null;
  phoneNumber?: string | null;
  companyName?: string | null;
}
```
### Return Type
Recall that executing the `UpdateCustomer` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateCustomerData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateCustomerData {
  customer_update?: Customer_Key | null;
}
```
### Using `UpdateCustomer`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateCustomer, UpdateCustomerVariables } from '@dataconnect/generated';

// The `UpdateCustomer` mutation requires an argument of type `UpdateCustomerVariables`:
const updateCustomerVars: UpdateCustomerVariables = {
  id: ..., 
  name: ..., // optional
  email: ..., // optional
  authId: ..., // optional
  phoneNumber: ..., // optional
  companyName: ..., // optional
};

// Call the `updateCustomer()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateCustomer(updateCustomerVars);
// Variables can be defined inline as well.
const { data } = await updateCustomer({ id: ..., name: ..., email: ..., authId: ..., phoneNumber: ..., companyName: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateCustomer(dataConnect, updateCustomerVars);

console.log(data.customer_update);

// Or, you can use the `Promise` API.
updateCustomer(updateCustomerVars).then((response) => {
  const data = response.data;
  console.log(data.customer_update);
});
```

### Using `UpdateCustomer`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateCustomerRef, UpdateCustomerVariables } from '@dataconnect/generated';

// The `UpdateCustomer` mutation requires an argument of type `UpdateCustomerVariables`:
const updateCustomerVars: UpdateCustomerVariables = {
  id: ..., 
  name: ..., // optional
  email: ..., // optional
  authId: ..., // optional
  phoneNumber: ..., // optional
  companyName: ..., // optional
};

// Call the `updateCustomerRef()` function to get a reference to the mutation.
const ref = updateCustomerRef(updateCustomerVars);
// Variables can be defined inline as well.
const ref = updateCustomerRef({ id: ..., name: ..., email: ..., authId: ..., phoneNumber: ..., companyName: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateCustomerRef(dataConnect, updateCustomerVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.customer_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.customer_update);
});
```

## DeleteCustomer
You can execute the `DeleteCustomer` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteCustomer(vars: DeleteCustomerVariables): MutationPromise<DeleteCustomerData, DeleteCustomerVariables>;

interface DeleteCustomerRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteCustomerVariables): MutationRef<DeleteCustomerData, DeleteCustomerVariables>;
}
export const deleteCustomerRef: DeleteCustomerRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteCustomer(dc: DataConnect, vars: DeleteCustomerVariables): MutationPromise<DeleteCustomerData, DeleteCustomerVariables>;

interface DeleteCustomerRef {
  ...
  (dc: DataConnect, vars: DeleteCustomerVariables): MutationRef<DeleteCustomerData, DeleteCustomerVariables>;
}
export const deleteCustomerRef: DeleteCustomerRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteCustomerRef:
```typescript
const name = deleteCustomerRef.operationName;
console.log(name);
```

### Variables
The `DeleteCustomer` mutation requires an argument of type `DeleteCustomerVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteCustomerVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteCustomer` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteCustomerData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteCustomerData {
  customer_delete?: Customer_Key | null;
}
```
### Using `DeleteCustomer`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteCustomer, DeleteCustomerVariables } from '@dataconnect/generated';

// The `DeleteCustomer` mutation requires an argument of type `DeleteCustomerVariables`:
const deleteCustomerVars: DeleteCustomerVariables = {
  id: ..., 
};

// Call the `deleteCustomer()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteCustomer(deleteCustomerVars);
// Variables can be defined inline as well.
const { data } = await deleteCustomer({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteCustomer(dataConnect, deleteCustomerVars);

console.log(data.customer_delete);

// Or, you can use the `Promise` API.
deleteCustomer(deleteCustomerVars).then((response) => {
  const data = response.data;
  console.log(data.customer_delete);
});
```

### Using `DeleteCustomer`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteCustomerRef, DeleteCustomerVariables } from '@dataconnect/generated';

// The `DeleteCustomer` mutation requires an argument of type `DeleteCustomerVariables`:
const deleteCustomerVars: DeleteCustomerVariables = {
  id: ..., 
};

// Call the `deleteCustomerRef()` function to get a reference to the mutation.
const ref = deleteCustomerRef(deleteCustomerVars);
// Variables can be defined inline as well.
const ref = deleteCustomerRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteCustomerRef(dataConnect, deleteCustomerVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.customer_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.customer_delete);
});
```

## CreateProject
You can execute the `CreateProject` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createProject(vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;

interface CreateProjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
}
export const createProjectRef: CreateProjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createProject(dc: DataConnect, vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;

interface CreateProjectRef {
  ...
  (dc: DataConnect, vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
}
export const createProjectRef: CreateProjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createProjectRef:
```typescript
const name = createProjectRef.operationName;
console.log(name);
```

### Variables
The `CreateProject` mutation requires an argument of type `CreateProjectVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateProjectVariables {
  title: string;
  status: string;
  customerId: UUIDString;
}
```
### Return Type
Recall that executing the `CreateProject` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateProjectData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateProjectData {
  project_insert: Project_Key;
}
```
### Using `CreateProject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createProject, CreateProjectVariables } from '@dataconnect/generated';

// The `CreateProject` mutation requires an argument of type `CreateProjectVariables`:
const createProjectVars: CreateProjectVariables = {
  title: ..., 
  status: ..., 
  customerId: ..., 
};

// Call the `createProject()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createProject(createProjectVars);
// Variables can be defined inline as well.
const { data } = await createProject({ title: ..., status: ..., customerId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createProject(dataConnect, createProjectVars);

console.log(data.project_insert);

// Or, you can use the `Promise` API.
createProject(createProjectVars).then((response) => {
  const data = response.data;
  console.log(data.project_insert);
});
```

### Using `CreateProject`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createProjectRef, CreateProjectVariables } from '@dataconnect/generated';

// The `CreateProject` mutation requires an argument of type `CreateProjectVariables`:
const createProjectVars: CreateProjectVariables = {
  title: ..., 
  status: ..., 
  customerId: ..., 
};

// Call the `createProjectRef()` function to get a reference to the mutation.
const ref = createProjectRef(createProjectVars);
// Variables can be defined inline as well.
const ref = createProjectRef({ title: ..., status: ..., customerId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createProjectRef(dataConnect, createProjectVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.project_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.project_insert);
});
```

## UpdateProject
You can execute the `UpdateProject` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateProject(vars: UpdateProjectVariables): MutationPromise<UpdateProjectData, UpdateProjectVariables>;

interface UpdateProjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateProjectVariables): MutationRef<UpdateProjectData, UpdateProjectVariables>;
}
export const updateProjectRef: UpdateProjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateProject(dc: DataConnect, vars: UpdateProjectVariables): MutationPromise<UpdateProjectData, UpdateProjectVariables>;

interface UpdateProjectRef {
  ...
  (dc: DataConnect, vars: UpdateProjectVariables): MutationRef<UpdateProjectData, UpdateProjectVariables>;
}
export const updateProjectRef: UpdateProjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateProjectRef:
```typescript
const name = updateProjectRef.operationName;
console.log(name);
```

### Variables
The `UpdateProject` mutation requires an argument of type `UpdateProjectVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateProjectVariables {
  id: UUIDString;
  title?: string | null;
  status?: string | null;
  description?: string | null;
  startDate?: DateString | null;
  endDate?: DateString | null;
}
```
### Return Type
Recall that executing the `UpdateProject` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateProjectData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateProjectData {
  project_update?: Project_Key | null;
}
```
### Using `UpdateProject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateProject, UpdateProjectVariables } from '@dataconnect/generated';

// The `UpdateProject` mutation requires an argument of type `UpdateProjectVariables`:
const updateProjectVars: UpdateProjectVariables = {
  id: ..., 
  title: ..., // optional
  status: ..., // optional
  description: ..., // optional
  startDate: ..., // optional
  endDate: ..., // optional
};

// Call the `updateProject()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateProject(updateProjectVars);
// Variables can be defined inline as well.
const { data } = await updateProject({ id: ..., title: ..., status: ..., description: ..., startDate: ..., endDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateProject(dataConnect, updateProjectVars);

console.log(data.project_update);

// Or, you can use the `Promise` API.
updateProject(updateProjectVars).then((response) => {
  const data = response.data;
  console.log(data.project_update);
});
```

### Using `UpdateProject`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateProjectRef, UpdateProjectVariables } from '@dataconnect/generated';

// The `UpdateProject` mutation requires an argument of type `UpdateProjectVariables`:
const updateProjectVars: UpdateProjectVariables = {
  id: ..., 
  title: ..., // optional
  status: ..., // optional
  description: ..., // optional
  startDate: ..., // optional
  endDate: ..., // optional
};

// Call the `updateProjectRef()` function to get a reference to the mutation.
const ref = updateProjectRef(updateProjectVars);
// Variables can be defined inline as well.
const ref = updateProjectRef({ id: ..., title: ..., status: ..., description: ..., startDate: ..., endDate: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateProjectRef(dataConnect, updateProjectVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.project_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.project_update);
});
```

## DeleteProject
You can execute the `DeleteProject` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteProject(vars: DeleteProjectVariables): MutationPromise<DeleteProjectData, DeleteProjectVariables>;

interface DeleteProjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteProjectVariables): MutationRef<DeleteProjectData, DeleteProjectVariables>;
}
export const deleteProjectRef: DeleteProjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteProject(dc: DataConnect, vars: DeleteProjectVariables): MutationPromise<DeleteProjectData, DeleteProjectVariables>;

interface DeleteProjectRef {
  ...
  (dc: DataConnect, vars: DeleteProjectVariables): MutationRef<DeleteProjectData, DeleteProjectVariables>;
}
export const deleteProjectRef: DeleteProjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteProjectRef:
```typescript
const name = deleteProjectRef.operationName;
console.log(name);
```

### Variables
The `DeleteProject` mutation requires an argument of type `DeleteProjectVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteProjectVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteProject` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteProjectData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteProjectData {
  project_delete?: Project_Key | null;
}
```
### Using `DeleteProject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteProject, DeleteProjectVariables } from '@dataconnect/generated';

// The `DeleteProject` mutation requires an argument of type `DeleteProjectVariables`:
const deleteProjectVars: DeleteProjectVariables = {
  id: ..., 
};

// Call the `deleteProject()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteProject(deleteProjectVars);
// Variables can be defined inline as well.
const { data } = await deleteProject({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteProject(dataConnect, deleteProjectVars);

console.log(data.project_delete);

// Or, you can use the `Promise` API.
deleteProject(deleteProjectVars).then((response) => {
  const data = response.data;
  console.log(data.project_delete);
});
```

### Using `DeleteProject`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteProjectRef, DeleteProjectVariables } from '@dataconnect/generated';

// The `DeleteProject` mutation requires an argument of type `DeleteProjectVariables`:
const deleteProjectVars: DeleteProjectVariables = {
  id: ..., 
};

// Call the `deleteProjectRef()` function to get a reference to the mutation.
const ref = deleteProjectRef(deleteProjectVars);
// Variables can be defined inline as well.
const ref = deleteProjectRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteProjectRef(dataConnect, deleteProjectVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.project_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.project_delete);
});
```

## CreateMilestone
You can execute the `CreateMilestone` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createMilestone(vars: CreateMilestoneVariables): MutationPromise<CreateMilestoneData, CreateMilestoneVariables>;

interface CreateMilestoneRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateMilestoneVariables): MutationRef<CreateMilestoneData, CreateMilestoneVariables>;
}
export const createMilestoneRef: CreateMilestoneRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createMilestone(dc: DataConnect, vars: CreateMilestoneVariables): MutationPromise<CreateMilestoneData, CreateMilestoneVariables>;

interface CreateMilestoneRef {
  ...
  (dc: DataConnect, vars: CreateMilestoneVariables): MutationRef<CreateMilestoneData, CreateMilestoneVariables>;
}
export const createMilestoneRef: CreateMilestoneRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createMilestoneRef:
```typescript
const name = createMilestoneRef.operationName;
console.log(name);
```

### Variables
The `CreateMilestone` mutation requires an argument of type `CreateMilestoneVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateMilestoneVariables {
  title: string;
  dueDate: DateString;
  projectId: UUIDString;
  status: string;
}
```
### Return Type
Recall that executing the `CreateMilestone` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateMilestoneData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateMilestoneData {
  milestone_insert: Milestone_Key;
}
```
### Using `CreateMilestone`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createMilestone, CreateMilestoneVariables } from '@dataconnect/generated';

// The `CreateMilestone` mutation requires an argument of type `CreateMilestoneVariables`:
const createMilestoneVars: CreateMilestoneVariables = {
  title: ..., 
  dueDate: ..., 
  projectId: ..., 
  status: ..., 
};

// Call the `createMilestone()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createMilestone(createMilestoneVars);
// Variables can be defined inline as well.
const { data } = await createMilestone({ title: ..., dueDate: ..., projectId: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createMilestone(dataConnect, createMilestoneVars);

console.log(data.milestone_insert);

// Or, you can use the `Promise` API.
createMilestone(createMilestoneVars).then((response) => {
  const data = response.data;
  console.log(data.milestone_insert);
});
```

### Using `CreateMilestone`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createMilestoneRef, CreateMilestoneVariables } from '@dataconnect/generated';

// The `CreateMilestone` mutation requires an argument of type `CreateMilestoneVariables`:
const createMilestoneVars: CreateMilestoneVariables = {
  title: ..., 
  dueDate: ..., 
  projectId: ..., 
  status: ..., 
};

// Call the `createMilestoneRef()` function to get a reference to the mutation.
const ref = createMilestoneRef(createMilestoneVars);
// Variables can be defined inline as well.
const ref = createMilestoneRef({ title: ..., dueDate: ..., projectId: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createMilestoneRef(dataConnect, createMilestoneVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.milestone_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.milestone_insert);
});
```

## UpdateMilestone
You can execute the `UpdateMilestone` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateMilestone(vars: UpdateMilestoneVariables): MutationPromise<UpdateMilestoneData, UpdateMilestoneVariables>;

interface UpdateMilestoneRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateMilestoneVariables): MutationRef<UpdateMilestoneData, UpdateMilestoneVariables>;
}
export const updateMilestoneRef: UpdateMilestoneRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateMilestone(dc: DataConnect, vars: UpdateMilestoneVariables): MutationPromise<UpdateMilestoneData, UpdateMilestoneVariables>;

interface UpdateMilestoneRef {
  ...
  (dc: DataConnect, vars: UpdateMilestoneVariables): MutationRef<UpdateMilestoneData, UpdateMilestoneVariables>;
}
export const updateMilestoneRef: UpdateMilestoneRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateMilestoneRef:
```typescript
const name = updateMilestoneRef.operationName;
console.log(name);
```

### Variables
The `UpdateMilestone` mutation requires an argument of type `UpdateMilestoneVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateMilestoneVariables {
  id: UUIDString;
  title?: string | null;
  dueDate?: DateString | null;
  status?: string | null;
  description?: string | null;
}
```
### Return Type
Recall that executing the `UpdateMilestone` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateMilestoneData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateMilestoneData {
  milestone_update?: Milestone_Key | null;
}
```
### Using `UpdateMilestone`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateMilestone, UpdateMilestoneVariables } from '@dataconnect/generated';

// The `UpdateMilestone` mutation requires an argument of type `UpdateMilestoneVariables`:
const updateMilestoneVars: UpdateMilestoneVariables = {
  id: ..., 
  title: ..., // optional
  dueDate: ..., // optional
  status: ..., // optional
  description: ..., // optional
};

// Call the `updateMilestone()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateMilestone(updateMilestoneVars);
// Variables can be defined inline as well.
const { data } = await updateMilestone({ id: ..., title: ..., dueDate: ..., status: ..., description: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateMilestone(dataConnect, updateMilestoneVars);

console.log(data.milestone_update);

// Or, you can use the `Promise` API.
updateMilestone(updateMilestoneVars).then((response) => {
  const data = response.data;
  console.log(data.milestone_update);
});
```

### Using `UpdateMilestone`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateMilestoneRef, UpdateMilestoneVariables } from '@dataconnect/generated';

// The `UpdateMilestone` mutation requires an argument of type `UpdateMilestoneVariables`:
const updateMilestoneVars: UpdateMilestoneVariables = {
  id: ..., 
  title: ..., // optional
  dueDate: ..., // optional
  status: ..., // optional
  description: ..., // optional
};

// Call the `updateMilestoneRef()` function to get a reference to the mutation.
const ref = updateMilestoneRef(updateMilestoneVars);
// Variables can be defined inline as well.
const ref = updateMilestoneRef({ id: ..., title: ..., dueDate: ..., status: ..., description: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateMilestoneRef(dataConnect, updateMilestoneVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.milestone_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.milestone_update);
});
```

## DeleteMilestone
You can execute the `DeleteMilestone` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteMilestone(vars: DeleteMilestoneVariables): MutationPromise<DeleteMilestoneData, DeleteMilestoneVariables>;

interface DeleteMilestoneRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteMilestoneVariables): MutationRef<DeleteMilestoneData, DeleteMilestoneVariables>;
}
export const deleteMilestoneRef: DeleteMilestoneRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteMilestone(dc: DataConnect, vars: DeleteMilestoneVariables): MutationPromise<DeleteMilestoneData, DeleteMilestoneVariables>;

interface DeleteMilestoneRef {
  ...
  (dc: DataConnect, vars: DeleteMilestoneVariables): MutationRef<DeleteMilestoneData, DeleteMilestoneVariables>;
}
export const deleteMilestoneRef: DeleteMilestoneRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteMilestoneRef:
```typescript
const name = deleteMilestoneRef.operationName;
console.log(name);
```

### Variables
The `DeleteMilestone` mutation requires an argument of type `DeleteMilestoneVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteMilestoneVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteMilestone` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteMilestoneData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteMilestoneData {
  milestone_delete?: Milestone_Key | null;
}
```
### Using `DeleteMilestone`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteMilestone, DeleteMilestoneVariables } from '@dataconnect/generated';

// The `DeleteMilestone` mutation requires an argument of type `DeleteMilestoneVariables`:
const deleteMilestoneVars: DeleteMilestoneVariables = {
  id: ..., 
};

// Call the `deleteMilestone()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteMilestone(deleteMilestoneVars);
// Variables can be defined inline as well.
const { data } = await deleteMilestone({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteMilestone(dataConnect, deleteMilestoneVars);

console.log(data.milestone_delete);

// Or, you can use the `Promise` API.
deleteMilestone(deleteMilestoneVars).then((response) => {
  const data = response.data;
  console.log(data.milestone_delete);
});
```

### Using `DeleteMilestone`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteMilestoneRef, DeleteMilestoneVariables } from '@dataconnect/generated';

// The `DeleteMilestone` mutation requires an argument of type `DeleteMilestoneVariables`:
const deleteMilestoneVars: DeleteMilestoneVariables = {
  id: ..., 
};

// Call the `deleteMilestoneRef()` function to get a reference to the mutation.
const ref = deleteMilestoneRef(deleteMilestoneVars);
// Variables can be defined inline as well.
const ref = deleteMilestoneRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteMilestoneRef(dataConnect, deleteMilestoneVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.milestone_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.milestone_delete);
});
```

## CreateTimeEntry
You can execute the `CreateTimeEntry` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createTimeEntry(vars: CreateTimeEntryVariables): MutationPromise<CreateTimeEntryData, CreateTimeEntryVariables>;

interface CreateTimeEntryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTimeEntryVariables): MutationRef<CreateTimeEntryData, CreateTimeEntryVariables>;
}
export const createTimeEntryRef: CreateTimeEntryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createTimeEntry(dc: DataConnect, vars: CreateTimeEntryVariables): MutationPromise<CreateTimeEntryData, CreateTimeEntryVariables>;

interface CreateTimeEntryRef {
  ...
  (dc: DataConnect, vars: CreateTimeEntryVariables): MutationRef<CreateTimeEntryData, CreateTimeEntryVariables>;
}
export const createTimeEntryRef: CreateTimeEntryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createTimeEntryRef:
```typescript
const name = createTimeEntryRef.operationName;
console.log(name);
```

### Variables
The `CreateTimeEntry` mutation requires an argument of type `CreateTimeEntryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateTimeEntryVariables {
  hours: number;
  date: DateString;
  workDescription: string;
  projectId?: UUIDString | null;
  milestoneId?: UUIDString | null;
}
```
### Return Type
Recall that executing the `CreateTimeEntry` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateTimeEntryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateTimeEntryData {
  timeEntry_insert: TimeEntry_Key;
}
```
### Using `CreateTimeEntry`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createTimeEntry, CreateTimeEntryVariables } from '@dataconnect/generated';

// The `CreateTimeEntry` mutation requires an argument of type `CreateTimeEntryVariables`:
const createTimeEntryVars: CreateTimeEntryVariables = {
  hours: ..., 
  date: ..., 
  workDescription: ..., 
  projectId: ..., // optional
  milestoneId: ..., // optional
};

// Call the `createTimeEntry()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createTimeEntry(createTimeEntryVars);
// Variables can be defined inline as well.
const { data } = await createTimeEntry({ hours: ..., date: ..., workDescription: ..., projectId: ..., milestoneId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createTimeEntry(dataConnect, createTimeEntryVars);

console.log(data.timeEntry_insert);

// Or, you can use the `Promise` API.
createTimeEntry(createTimeEntryVars).then((response) => {
  const data = response.data;
  console.log(data.timeEntry_insert);
});
```

### Using `CreateTimeEntry`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createTimeEntryRef, CreateTimeEntryVariables } from '@dataconnect/generated';

// The `CreateTimeEntry` mutation requires an argument of type `CreateTimeEntryVariables`:
const createTimeEntryVars: CreateTimeEntryVariables = {
  hours: ..., 
  date: ..., 
  workDescription: ..., 
  projectId: ..., // optional
  milestoneId: ..., // optional
};

// Call the `createTimeEntryRef()` function to get a reference to the mutation.
const ref = createTimeEntryRef(createTimeEntryVars);
// Variables can be defined inline as well.
const ref = createTimeEntryRef({ hours: ..., date: ..., workDescription: ..., projectId: ..., milestoneId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createTimeEntryRef(dataConnect, createTimeEntryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.timeEntry_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.timeEntry_insert);
});
```

## UpdateTimeEntry
You can execute the `UpdateTimeEntry` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateTimeEntry(vars: UpdateTimeEntryVariables): MutationPromise<UpdateTimeEntryData, UpdateTimeEntryVariables>;

interface UpdateTimeEntryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTimeEntryVariables): MutationRef<UpdateTimeEntryData, UpdateTimeEntryVariables>;
}
export const updateTimeEntryRef: UpdateTimeEntryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateTimeEntry(dc: DataConnect, vars: UpdateTimeEntryVariables): MutationPromise<UpdateTimeEntryData, UpdateTimeEntryVariables>;

interface UpdateTimeEntryRef {
  ...
  (dc: DataConnect, vars: UpdateTimeEntryVariables): MutationRef<UpdateTimeEntryData, UpdateTimeEntryVariables>;
}
export const updateTimeEntryRef: UpdateTimeEntryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateTimeEntryRef:
```typescript
const name = updateTimeEntryRef.operationName;
console.log(name);
```

### Variables
The `UpdateTimeEntry` mutation requires an argument of type `UpdateTimeEntryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateTimeEntryVariables {
  id: UUIDString;
  hours?: number | null;
}
```
### Return Type
Recall that executing the `UpdateTimeEntry` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateTimeEntryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateTimeEntryData {
  timeEntry_update?: TimeEntry_Key | null;
}
```
### Using `UpdateTimeEntry`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateTimeEntry, UpdateTimeEntryVariables } from '@dataconnect/generated';

// The `UpdateTimeEntry` mutation requires an argument of type `UpdateTimeEntryVariables`:
const updateTimeEntryVars: UpdateTimeEntryVariables = {
  id: ..., 
  hours: ..., // optional
};

// Call the `updateTimeEntry()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateTimeEntry(updateTimeEntryVars);
// Variables can be defined inline as well.
const { data } = await updateTimeEntry({ id: ..., hours: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateTimeEntry(dataConnect, updateTimeEntryVars);

console.log(data.timeEntry_update);

// Or, you can use the `Promise` API.
updateTimeEntry(updateTimeEntryVars).then((response) => {
  const data = response.data;
  console.log(data.timeEntry_update);
});
```

### Using `UpdateTimeEntry`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateTimeEntryRef, UpdateTimeEntryVariables } from '@dataconnect/generated';

// The `UpdateTimeEntry` mutation requires an argument of type `UpdateTimeEntryVariables`:
const updateTimeEntryVars: UpdateTimeEntryVariables = {
  id: ..., 
  hours: ..., // optional
};

// Call the `updateTimeEntryRef()` function to get a reference to the mutation.
const ref = updateTimeEntryRef(updateTimeEntryVars);
// Variables can be defined inline as well.
const ref = updateTimeEntryRef({ id: ..., hours: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateTimeEntryRef(dataConnect, updateTimeEntryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.timeEntry_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.timeEntry_update);
});
```

## DeleteTimeEntry
You can execute the `DeleteTimeEntry` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteTimeEntry(vars: DeleteTimeEntryVariables): MutationPromise<DeleteTimeEntryData, DeleteTimeEntryVariables>;

interface DeleteTimeEntryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteTimeEntryVariables): MutationRef<DeleteTimeEntryData, DeleteTimeEntryVariables>;
}
export const deleteTimeEntryRef: DeleteTimeEntryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteTimeEntry(dc: DataConnect, vars: DeleteTimeEntryVariables): MutationPromise<DeleteTimeEntryData, DeleteTimeEntryVariables>;

interface DeleteTimeEntryRef {
  ...
  (dc: DataConnect, vars: DeleteTimeEntryVariables): MutationRef<DeleteTimeEntryData, DeleteTimeEntryVariables>;
}
export const deleteTimeEntryRef: DeleteTimeEntryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteTimeEntryRef:
```typescript
const name = deleteTimeEntryRef.operationName;
console.log(name);
```

### Variables
The `DeleteTimeEntry` mutation requires an argument of type `DeleteTimeEntryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteTimeEntryVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteTimeEntry` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteTimeEntryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteTimeEntryData {
  timeEntry_delete?: TimeEntry_Key | null;
}
```
### Using `DeleteTimeEntry`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteTimeEntry, DeleteTimeEntryVariables } from '@dataconnect/generated';

// The `DeleteTimeEntry` mutation requires an argument of type `DeleteTimeEntryVariables`:
const deleteTimeEntryVars: DeleteTimeEntryVariables = {
  id: ..., 
};

// Call the `deleteTimeEntry()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteTimeEntry(deleteTimeEntryVars);
// Variables can be defined inline as well.
const { data } = await deleteTimeEntry({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteTimeEntry(dataConnect, deleteTimeEntryVars);

console.log(data.timeEntry_delete);

// Or, you can use the `Promise` API.
deleteTimeEntry(deleteTimeEntryVars).then((response) => {
  const data = response.data;
  console.log(data.timeEntry_delete);
});
```

### Using `DeleteTimeEntry`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteTimeEntryRef, DeleteTimeEntryVariables } from '@dataconnect/generated';

// The `DeleteTimeEntry` mutation requires an argument of type `DeleteTimeEntryVariables`:
const deleteTimeEntryVars: DeleteTimeEntryVariables = {
  id: ..., 
};

// Call the `deleteTimeEntryRef()` function to get a reference to the mutation.
const ref = deleteTimeEntryRef(deleteTimeEntryVars);
// Variables can be defined inline as well.
const ref = deleteTimeEntryRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteTimeEntryRef(dataConnect, deleteTimeEntryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.timeEntry_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.timeEntry_delete);
});
```

## CreateInvoice
You can execute the `CreateInvoice` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createInvoice(vars: CreateInvoiceVariables): MutationPromise<CreateInvoiceData, CreateInvoiceVariables>;

interface CreateInvoiceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateInvoiceVariables): MutationRef<CreateInvoiceData, CreateInvoiceVariables>;
}
export const createInvoiceRef: CreateInvoiceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createInvoice(dc: DataConnect, vars: CreateInvoiceVariables): MutationPromise<CreateInvoiceData, CreateInvoiceVariables>;

interface CreateInvoiceRef {
  ...
  (dc: DataConnect, vars: CreateInvoiceVariables): MutationRef<CreateInvoiceData, CreateInvoiceVariables>;
}
export const createInvoiceRef: CreateInvoiceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createInvoiceRef:
```typescript
const name = createInvoiceRef.operationName;
console.log(name);
```

### Variables
The `CreateInvoice` mutation requires an argument of type `CreateInvoiceVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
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
```
### Return Type
Recall that executing the `CreateInvoice` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateInvoiceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateInvoiceData {
  invoice_insert: Invoice_Key;
}
```
### Using `CreateInvoice`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createInvoice, CreateInvoiceVariables } from '@dataconnect/generated';

// The `CreateInvoice` mutation requires an argument of type `CreateInvoiceVariables`:
const createInvoiceVars: CreateInvoiceVariables = {
  totalAmount: ..., 
  status: ..., 
  customerId: ..., 
  projectId: ..., 
  dueDate: ..., // optional
  currency: ..., // optional
  invoiceNumber: ..., // optional
  notes: ..., // optional
};

// Call the `createInvoice()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createInvoice(createInvoiceVars);
// Variables can be defined inline as well.
const { data } = await createInvoice({ totalAmount: ..., status: ..., customerId: ..., projectId: ..., dueDate: ..., currency: ..., invoiceNumber: ..., notes: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createInvoice(dataConnect, createInvoiceVars);

console.log(data.invoice_insert);

// Or, you can use the `Promise` API.
createInvoice(createInvoiceVars).then((response) => {
  const data = response.data;
  console.log(data.invoice_insert);
});
```

### Using `CreateInvoice`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createInvoiceRef, CreateInvoiceVariables } from '@dataconnect/generated';

// The `CreateInvoice` mutation requires an argument of type `CreateInvoiceVariables`:
const createInvoiceVars: CreateInvoiceVariables = {
  totalAmount: ..., 
  status: ..., 
  customerId: ..., 
  projectId: ..., 
  dueDate: ..., // optional
  currency: ..., // optional
  invoiceNumber: ..., // optional
  notes: ..., // optional
};

// Call the `createInvoiceRef()` function to get a reference to the mutation.
const ref = createInvoiceRef(createInvoiceVars);
// Variables can be defined inline as well.
const ref = createInvoiceRef({ totalAmount: ..., status: ..., customerId: ..., projectId: ..., dueDate: ..., currency: ..., invoiceNumber: ..., notes: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createInvoiceRef(dataConnect, createInvoiceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.invoice_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.invoice_insert);
});
```

## CreateInvoiceLine
You can execute the `CreateInvoiceLine` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createInvoiceLine(vars: CreateInvoiceLineVariables): MutationPromise<CreateInvoiceLineData, CreateInvoiceLineVariables>;

interface CreateInvoiceLineRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateInvoiceLineVariables): MutationRef<CreateInvoiceLineData, CreateInvoiceLineVariables>;
}
export const createInvoiceLineRef: CreateInvoiceLineRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createInvoiceLine(dc: DataConnect, vars: CreateInvoiceLineVariables): MutationPromise<CreateInvoiceLineData, CreateInvoiceLineVariables>;

interface CreateInvoiceLineRef {
  ...
  (dc: DataConnect, vars: CreateInvoiceLineVariables): MutationRef<CreateInvoiceLineData, CreateInvoiceLineVariables>;
}
export const createInvoiceLineRef: CreateInvoiceLineRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createInvoiceLineRef:
```typescript
const name = createInvoiceLineRef.operationName;
console.log(name);
```

### Variables
The `CreateInvoiceLine` mutation requires an argument of type `CreateInvoiceLineVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateInvoiceLineVariables {
  invoiceId: UUIDString;
  description: string;
  quantity: number;
  unitAmount: number;
  amount: number;
  timeEntryId?: UUIDString | null;
}
```
### Return Type
Recall that executing the `CreateInvoiceLine` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateInvoiceLineData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateInvoiceLineData {
  invoiceLine_insert: InvoiceLine_Key;
}
```
### Using `CreateInvoiceLine`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createInvoiceLine, CreateInvoiceLineVariables } from '@dataconnect/generated';

// The `CreateInvoiceLine` mutation requires an argument of type `CreateInvoiceLineVariables`:
const createInvoiceLineVars: CreateInvoiceLineVariables = {
  invoiceId: ..., 
  description: ..., 
  quantity: ..., 
  unitAmount: ..., 
  amount: ..., 
  timeEntryId: ..., // optional
};

// Call the `createInvoiceLine()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createInvoiceLine(createInvoiceLineVars);
// Variables can be defined inline as well.
const { data } = await createInvoiceLine({ invoiceId: ..., description: ..., quantity: ..., unitAmount: ..., amount: ..., timeEntryId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createInvoiceLine(dataConnect, createInvoiceLineVars);

console.log(data.invoiceLine_insert);

// Or, you can use the `Promise` API.
createInvoiceLine(createInvoiceLineVars).then((response) => {
  const data = response.data;
  console.log(data.invoiceLine_insert);
});
```

### Using `CreateInvoiceLine`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createInvoiceLineRef, CreateInvoiceLineVariables } from '@dataconnect/generated';

// The `CreateInvoiceLine` mutation requires an argument of type `CreateInvoiceLineVariables`:
const createInvoiceLineVars: CreateInvoiceLineVariables = {
  invoiceId: ..., 
  description: ..., 
  quantity: ..., 
  unitAmount: ..., 
  amount: ..., 
  timeEntryId: ..., // optional
};

// Call the `createInvoiceLineRef()` function to get a reference to the mutation.
const ref = createInvoiceLineRef(createInvoiceLineVars);
// Variables can be defined inline as well.
const ref = createInvoiceLineRef({ invoiceId: ..., description: ..., quantity: ..., unitAmount: ..., amount: ..., timeEntryId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createInvoiceLineRef(dataConnect, createInvoiceLineVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.invoiceLine_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.invoiceLine_insert);
});
```

## UpdateInvoice
You can execute the `UpdateInvoice` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateInvoice(vars: UpdateInvoiceVariables): MutationPromise<UpdateInvoiceData, UpdateInvoiceVariables>;

interface UpdateInvoiceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateInvoiceVariables): MutationRef<UpdateInvoiceData, UpdateInvoiceVariables>;
}
export const updateInvoiceRef: UpdateInvoiceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateInvoice(dc: DataConnect, vars: UpdateInvoiceVariables): MutationPromise<UpdateInvoiceData, UpdateInvoiceVariables>;

interface UpdateInvoiceRef {
  ...
  (dc: DataConnect, vars: UpdateInvoiceVariables): MutationRef<UpdateInvoiceData, UpdateInvoiceVariables>;
}
export const updateInvoiceRef: UpdateInvoiceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateInvoiceRef:
```typescript
const name = updateInvoiceRef.operationName;
console.log(name);
```

### Variables
The `UpdateInvoice` mutation requires an argument of type `UpdateInvoiceVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateInvoiceVariables {
  id: UUIDString;
  status?: string | null;
  paidAt?: TimestampString | null;
}
```
### Return Type
Recall that executing the `UpdateInvoice` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateInvoiceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateInvoiceData {
  invoice_update?: Invoice_Key | null;
}
```
### Using `UpdateInvoice`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateInvoice, UpdateInvoiceVariables } from '@dataconnect/generated';

// The `UpdateInvoice` mutation requires an argument of type `UpdateInvoiceVariables`:
const updateInvoiceVars: UpdateInvoiceVariables = {
  id: ..., 
  status: ..., // optional
  paidAt: ..., // optional
};

// Call the `updateInvoice()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateInvoice(updateInvoiceVars);
// Variables can be defined inline as well.
const { data } = await updateInvoice({ id: ..., status: ..., paidAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateInvoice(dataConnect, updateInvoiceVars);

console.log(data.invoice_update);

// Or, you can use the `Promise` API.
updateInvoice(updateInvoiceVars).then((response) => {
  const data = response.data;
  console.log(data.invoice_update);
});
```

### Using `UpdateInvoice`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateInvoiceRef, UpdateInvoiceVariables } from '@dataconnect/generated';

// The `UpdateInvoice` mutation requires an argument of type `UpdateInvoiceVariables`:
const updateInvoiceVars: UpdateInvoiceVariables = {
  id: ..., 
  status: ..., // optional
  paidAt: ..., // optional
};

// Call the `updateInvoiceRef()` function to get a reference to the mutation.
const ref = updateInvoiceRef(updateInvoiceVars);
// Variables can be defined inline as well.
const ref = updateInvoiceRef({ id: ..., status: ..., paidAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateInvoiceRef(dataConnect, updateInvoiceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.invoice_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.invoice_update);
});
```

## CreatePayment
You can execute the `CreatePayment` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createPayment(vars: CreatePaymentVariables): MutationPromise<CreatePaymentData, CreatePaymentVariables>;

interface CreatePaymentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreatePaymentVariables): MutationRef<CreatePaymentData, CreatePaymentVariables>;
}
export const createPaymentRef: CreatePaymentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createPayment(dc: DataConnect, vars: CreatePaymentVariables): MutationPromise<CreatePaymentData, CreatePaymentVariables>;

interface CreatePaymentRef {
  ...
  (dc: DataConnect, vars: CreatePaymentVariables): MutationRef<CreatePaymentData, CreatePaymentVariables>;
}
export const createPaymentRef: CreatePaymentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createPaymentRef:
```typescript
const name = createPaymentRef.operationName;
console.log(name);
```

### Variables
The `CreatePayment` mutation requires an argument of type `CreatePaymentVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreatePaymentVariables {
  invoiceId: UUIDString;
  providerOrderId?: string | null;
  providerCaptureId?: string | null;
  status: string;
  amount: number;
  currency: string;
  payerId?: string | null;
}
```
### Return Type
Recall that executing the `CreatePayment` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreatePaymentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreatePaymentData {
  payment_insert: Payment_Key;
}
```
### Using `CreatePayment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createPayment, CreatePaymentVariables } from '@dataconnect/generated';

// The `CreatePayment` mutation requires an argument of type `CreatePaymentVariables`:
const createPaymentVars: CreatePaymentVariables = {
  invoiceId: ..., 
  providerOrderId: ..., // optional
  providerCaptureId: ..., // optional
  status: ..., 
  amount: ..., 
  currency: ..., 
  payerId: ..., // optional
};

// Call the `createPayment()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createPayment(createPaymentVars);
// Variables can be defined inline as well.
const { data } = await createPayment({ invoiceId: ..., providerOrderId: ..., providerCaptureId: ..., status: ..., amount: ..., currency: ..., payerId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createPayment(dataConnect, createPaymentVars);

console.log(data.payment_insert);

// Or, you can use the `Promise` API.
createPayment(createPaymentVars).then((response) => {
  const data = response.data;
  console.log(data.payment_insert);
});
```

### Using `CreatePayment`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createPaymentRef, CreatePaymentVariables } from '@dataconnect/generated';

// The `CreatePayment` mutation requires an argument of type `CreatePaymentVariables`:
const createPaymentVars: CreatePaymentVariables = {
  invoiceId: ..., 
  providerOrderId: ..., // optional
  providerCaptureId: ..., // optional
  status: ..., 
  amount: ..., 
  currency: ..., 
  payerId: ..., // optional
};

// Call the `createPaymentRef()` function to get a reference to the mutation.
const ref = createPaymentRef(createPaymentVars);
// Variables can be defined inline as well.
const ref = createPaymentRef({ invoiceId: ..., providerOrderId: ..., providerCaptureId: ..., status: ..., amount: ..., currency: ..., payerId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createPaymentRef(dataConnect, createPaymentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.payment_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.payment_insert);
});
```

## DeleteInvoice
You can execute the `DeleteInvoice` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteInvoice(vars: DeleteInvoiceVariables): MutationPromise<DeleteInvoiceData, DeleteInvoiceVariables>;

interface DeleteInvoiceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteInvoiceVariables): MutationRef<DeleteInvoiceData, DeleteInvoiceVariables>;
}
export const deleteInvoiceRef: DeleteInvoiceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteInvoice(dc: DataConnect, vars: DeleteInvoiceVariables): MutationPromise<DeleteInvoiceData, DeleteInvoiceVariables>;

interface DeleteInvoiceRef {
  ...
  (dc: DataConnect, vars: DeleteInvoiceVariables): MutationRef<DeleteInvoiceData, DeleteInvoiceVariables>;
}
export const deleteInvoiceRef: DeleteInvoiceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteInvoiceRef:
```typescript
const name = deleteInvoiceRef.operationName;
console.log(name);
```

### Variables
The `DeleteInvoice` mutation requires an argument of type `DeleteInvoiceVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteInvoiceVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteInvoice` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteInvoiceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteInvoiceData {
  invoice_delete?: Invoice_Key | null;
}
```
### Using `DeleteInvoice`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteInvoice, DeleteInvoiceVariables } from '@dataconnect/generated';

// The `DeleteInvoice` mutation requires an argument of type `DeleteInvoiceVariables`:
const deleteInvoiceVars: DeleteInvoiceVariables = {
  id: ..., 
};

// Call the `deleteInvoice()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteInvoice(deleteInvoiceVars);
// Variables can be defined inline as well.
const { data } = await deleteInvoice({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteInvoice(dataConnect, deleteInvoiceVars);

console.log(data.invoice_delete);

// Or, you can use the `Promise` API.
deleteInvoice(deleteInvoiceVars).then((response) => {
  const data = response.data;
  console.log(data.invoice_delete);
});
```

### Using `DeleteInvoice`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteInvoiceRef, DeleteInvoiceVariables } from '@dataconnect/generated';

// The `DeleteInvoice` mutation requires an argument of type `DeleteInvoiceVariables`:
const deleteInvoiceVars: DeleteInvoiceVariables = {
  id: ..., 
};

// Call the `deleteInvoiceRef()` function to get a reference to the mutation.
const ref = deleteInvoiceRef(deleteInvoiceVars);
// Variables can be defined inline as well.
const ref = deleteInvoiceRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteInvoiceRef(dataConnect, deleteInvoiceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.invoice_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.invoice_delete);
});
```

