import { cleanup, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({
  callable: vi.fn(),
  listCustomers: vi.fn(),
  listProjects: vi.fn(),
  listMilestones: vi.fn(),
  listInvoices: vi.fn(),
  listTimeEntries: vi.fn(),
}))

vi.mock('./firebase', () => ({
  auth: {},
  dataConnect: {},
  functions: {},
  missingConfig: [],
}))

vi.mock('firebase/auth', () => ({
  GoogleAuthProvider: vi.fn(),
  onAuthStateChanged: (_auth, callback) => {
    callback({
      uid: 'staff-user',
      email: 'staff@example.com',
      getIdTokenResult: vi.fn().mockResolvedValue({claims: {staff: true}}),
    })
    return vi.fn()
  },
  sendPasswordResetEmail: vi.fn(),
  signInWithEmailAndPassword: vi.fn(),
  signInWithPopup: vi.fn(),
  signOut: vi.fn(),
  updatePassword: vi.fn(),
}))

vi.mock('firebase/functions', () => ({
  httpsCallable: (_functions, name) => {
    return (data) => mocks.callable(name, data)
  },
}))

vi.mock('@dataconnect/generated', () => ({
  createInvoice: vi.fn(),
  createInvoiceLine: vi.fn(),
  createMilestone: vi.fn(),
  createProject: vi.fn(),
  deleteInvoice: vi.fn(),
  getCustomerByAuthId: vi.fn(),
  listCustomers: (...args) => mocks.listCustomers(...args),
  listInvoices: (...args) => mocks.listInvoices(...args),
  listMilestones: (...args) => mocks.listMilestones(...args),
  listProjects: (...args) => mocks.listProjects(...args),
  listTimeEntries: (...args) => mocks.listTimeEntries(...args),
  myInvoices: vi.fn(),
  myMilestones: vi.fn(),
  myProjects: vi.fn(),
  updateCustomer: vi.fn(),
  updateMilestone: vi.fn(),
  updateProject: vi.fn(),
}))

import App from './App'

describe('staff front-end workflows', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    window.confirm = vi.fn(() => true)
    mocks.listCustomers.mockResolvedValue({
      data: {customers: [{
        id: 'customer-1',
        name: 'Test Customer',
        email: 'customer@example.com',
        phoneNumber: '555-0100',
        companyName: 'Test Co',
        authId: 'uid-1',
      }]},
    })
    mocks.listProjects.mockResolvedValue({data: {projects: []}})
    mocks.listMilestones.mockResolvedValue({data: {milestones: []}})
    mocks.listInvoices.mockResolvedValue({data: {invoices: []}})
    mocks.listTimeEntries.mockResolvedValue({data: {timeEntries: []}})
    mocks.callable.mockImplementation((name) => {
      if (name === 'listStaffAccounts') {
        return Promise.resolve({data: {users: [{
          uid: 'staff-1',
          email: 'staff@example.com',
          displayName: 'Test Staff',
          disabled: false,
        }]}})
      }
      return Promise.resolve({data: {}})
    })
  })

  afterEach(cleanup)

  it('renders staff navigation and customer list', async () => {
    render(<App />)
    expect(await screen.findByRole('heading', {level: 1, name: 'Customers'})).toBeInTheDocument()
    expect(await screen.findByText('Test Customer')).toBeInTheDocument()
  })

  it('opens and closes the add customer modal', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findByText('Test Customer')
    await user.click(screen.getByRole('button', {name: 'Add customer'}))
    expect(screen.getByRole('dialog', {name: 'Add customer'})).toBeInTheDocument()
    await user.click(screen.getByRole('button', {name: 'Close'}))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('refreshes the customer list after adding a customer', async () => {
    const user = userEvent.setup()
    mocks.callable.mockImplementation((name) => {
      if (name === 'provisionCustomerAccount') {
        return Promise.resolve({
          data: {uid: 'uid-2', customerId: 'customer-2'},
        })
      }
      return Promise.resolve({data: {}})
    })
    mocks.listCustomers
      .mockResolvedValueOnce({
        data: {customers: []},
      })
      .mockResolvedValue({
        data: {customers: [{
          id: 'customer-2',
          name: 'Added Customer',
          email: 'added@example.com',
          phoneNumber: '',
          companyName: 'Added Co',
          authId: 'uid-2',
        }]},
      })
    render(<App />)
    await screen.findByText('No customers found.')
    await user.click(screen.getByRole('button', {name: 'Add customer'}))
    await user.type(screen.getByLabelText('Name'), 'Added Customer')
    await user.type(screen.getByLabelText('Email'), 'added@example.com')
    await user.type(screen.getByLabelText('Company'), 'Added Co')
    const dialog = screen.getByRole('dialog', {name: 'Add customer'})
    await user.click(within(dialog).getByRole('button', {name: 'Add customer'}))
    await waitFor(() => expect(screen.getByText('Added Customer')).toBeInTheDocument())
  })

  it('opens edit customer modal and invokes guarded delete', async () => {
    const user = userEvent.setup()
    mocks.listCustomers
      .mockResolvedValueOnce({
        data: {customers: [{
          id: 'customer-1',
          name: 'Test Customer',
          email: 'customer@example.com',
          phoneNumber: '555-0100',
          companyName: 'Test Co',
          authId: 'uid-1',
        }]},
      })
      .mockResolvedValue({data: {customers: []}})
    mocks.callable.mockImplementation((name) => {
      if (name === 'deleteCustomerIfUnreferenced') {
        return Promise.resolve({data: {deleted: true}})
      }
      return Promise.resolve({data: {}})
    })
    render(<App />)
    await screen.findByText('Test Customer')
    await user.click(screen.getByRole('button', {name: 'Edit Test Customer'}))
    expect(screen.getByRole('dialog', {name: 'Edit customer'})).toBeInTheDocument()
    await user.click(screen.getByRole('button', {name: 'Delete customer'}))
    await waitFor(() => expect(mocks.callable).toHaveBeenCalledWith(
      'deleteCustomerIfUnreferenced',
      {customerId: 'customer-1'}
    ))
    await waitFor(() => expect(screen.queryByText('Test Customer')).not.toBeInTheDocument())
  })

  it('navigates to staff accounts and renders icon actions', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findByText('Test Customer')
    await user.click(screen.getByRole('button', {name: 'Staff accounts'}))
    expect(await screen.findByText('Test Staff')).toBeInTheDocument()
    expect(screen.getByRole('button', {name: 'Edit staff@example.com'})).toBeInTheDocument()
    expect(screen.getByRole('button', {name: 'Reset password for staff@example.com'})).toBeInTheDocument()
    expect(screen.getByRole('button', {name: 'Disable staff@example.com'})).toBeInTheDocument()
    expect(screen.getByRole('button', {name: 'Remove staff@example.com'})).toBeInTheDocument()
  })

  it('opens add staff modal', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findByText('Test Customer')
    await user.click(screen.getByRole('button', {name: 'Staff accounts'}))
    await screen.findByText('Test Staff')
    await user.click(screen.getByRole('button', {name: 'Add staff account'}))
    expect(screen.getByRole('dialog', {name: 'Add staff account'})).toBeInTheDocument()
  })
})
