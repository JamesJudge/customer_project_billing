import { useEffect, useState } from 'react'
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updatePassword,
} from 'firebase/auth'
import { httpsCallable } from 'firebase/functions'
import {
  createInvoice,
  createInvoiceLine,
  createMilestone,
  createProject,
  deleteInvoice,
  getCustomerByAuthId,
  listCustomers,
  listInvoices,
  listMilestones,
  listProjects,
  listTimeEntries,
  myInvoices,
  myMilestones,
  myProjects,
  updateCustomer,
  updateMilestone,
  updateProject,
} from '@dataconnect/generated'
import { auth, dataConnect, functions, missingConfig } from './firebase'
import './App.css'

const emptyCustomer = { name: '', email: '', phoneNumber: '', companyName: '' }
const emptyProject = { title: '', status: 'PLANNED', customerId: '', description: '', startDate: '', endDate: '' }
const emptyMilestone = { title: '', dueDate: '', status: 'PLANNED', description: '' }

function Login({ onMessage }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)

  if (!auth) {
    return (
      <main className="login-page">
        <section className="login-card">
          <p className="eyebrow">Configuration required</p>
          <h1>Client Project Billing</h1>
          <p>Configure Firebase Web SDK values in <code>web-app/.env.local</code>.</p>
          <p>Missing: {missingConfig.join(', ')}</p>
        </section>
      </main>
    )
  }

  async function submit(event) {
    event.preventDefault()
    setBusy(true)
    onMessage('')
    try {
      await signInWithEmailAndPassword(auth, email, password)
    } catch (error) {
      onMessage(error.message)
    } finally {
      setBusy(false)
    }
  }

  async function googleSignIn() {
    setBusy(true)
    onMessage('')
    try {
      await signInWithPopup(auth, new GoogleAuthProvider())
    } catch (error) {
      onMessage(error.message)
    } finally {
      setBusy(false)
    }
  }

  async function resetPassword() {
    if (!email) {
      onMessage('Enter your email address before requesting a password reset.')
      return
    }
    setBusy(true)
    onMessage('')
    try {
      await sendPasswordResetEmail(auth, email)
      onMessage('Password reset email sent.')
    } catch (error) {
      onMessage(error.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <p className="eyebrow">Client project billing</p>
        <h1>Sign in</h1>
        <p className="subtitle">Manage customers, projects, timelines, and invoices.</p>
        <button className="google-button" type="button" onClick={googleSignIn} disabled={busy}>Continue with Google</button>
        <div className="divider"><span>or</span></div>
        <form onSubmit={submit}>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          <label htmlFor="password">Password</label>
          <input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
          <button className="primary-button" type="submit" disabled={busy}>Sign in</button>
        </form>
        <div className="login-actions">
          <button type="button" onClick={resetPassword} disabled={busy}>Forgot password?</button>
        </div>
      </section>
    </main>
  )
}

function ErrorNotice({ error }) {
  return error ? <div className="notice error" role="alert">{error}</div> : null
}

function PasswordChangeGate({ user, onChanged }) {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(event) {
    event.preventDefault()
    if (password.length < 8) {
      setError('New password must be at least 8 characters.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    setBusy(true)
    setError('')
    try {
      await updatePassword(user, password)
      await httpsCallable(functions, 'clearForcePasswordChange')({})
      await user.getIdToken(true)
      onChanged()
    } catch (changeError) {
      setError(changeError.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <p className="eyebrow">Security update required</p>
        <h1>Set a new password</h1>
        <p className="subtitle">This account was created with a temporary password.</p>
        {error && <div className="notice error" role="alert">{error}</div>}
        <form onSubmit={submit}>
          <label htmlFor="new-password">New password</label>
          <input id="new-password" type="password" minLength="8" value={password} onChange={(event) => setPassword(event.target.value)} required />
          <label htmlFor="confirm-password">Confirm password</label>
          <input id="confirm-password" type="password" minLength="8" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required />
          <button className="primary-button" type="submit" disabled={busy}>{busy ? 'Saving...' : 'Set password'}</button>
        </form>
      </section>
    </main>
  )
}

function CustomersPage() {
  const [customers, setCustomers] = useState([])
  const [form, setForm] = useState(emptyCustomer)
  const [editingId, setEditingId] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function load() {
    setError('')
    try {
      const response = await listCustomers(dataConnect)
      setCustomers(response.data.customers)
    } catch (loadError) {
      setError(loadError.message)
    }
  }

  useEffect(() => { load() }, [])

  function edit(customer) {
    setEditingId(customer.id)
    setForm({
      name: customer.name || '',
      email: customer.email || '',
      phoneNumber: customer.phoneNumber || '',
      companyName: customer.companyName || '',
    })
    setModalOpen(true)
  }

  function openAddModal() {
    setEditingId(null)
    setForm(emptyCustomer)
    setError('')
    setModalOpen(true)
  }

  function closeModal() {
    setModalOpen(false)
    setEditingId(null)
    setForm(emptyCustomer)
    setError('')
  }

  async function submit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      if (editingId) {
        await updateCustomer(dataConnect, {
          id: editingId,
          name: form.name,
          email: form.email,
          phoneNumber: form.phoneNumber || null,
          companyName: form.companyName || null,
        })
      } else {
        const result = await httpsCallable(functions, 'provisionCustomerAccount')({
          name: form.name,
          email: form.email,
          phoneNumber: form.phoneNumber || null,
          companyName: form.companyName || null,
        })
        setCustomers((currentCustomers) => [
          ...currentCustomers,
          {
            id: result.data.customerId || `pending-${result.data.uid || currentCustomers.length}`,
            name: form.name,
            email: form.email,
            phoneNumber: form.phoneNumber || '',
            companyName: form.companyName || '',
            authId: result.data.uid || '',
          },
        ])
      }
      setForm(emptyCustomer)
      setEditingId(null)
      setModalOpen(false)
      await load()
    } catch (submitError) {
      setError(submitError.message)
    } finally {
      setBusy(false)
    }
  }

  async function removeCustomer() {
    if (!editingId) return
    const customer = customers.find((item) => item.id === editingId)
    if (!window.confirm(`Delete ${customer?.name || 'this customer'}? This cannot be undone.`)) return
    const deletedCustomerId = editingId
    setBusy(true)
    setError('')
    try {
      await httpsCallable(functions, 'deleteCustomerIfUnreferenced')({customerId: editingId})
      setCustomers((currentCustomers) =>
        currentCustomers.filter((item) => item.id !== deletedCustomerId)
      )
      closeModal()
      await load()
    } catch (deleteError) {
      setError(deleteError.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="customers-layout">
      <section className="panel table-panel">
        <div className="panel-heading"><h2>Customers</h2><div className="table-actions"><button type="button" onClick={load}>Refresh</button><button className="primary-button" type="button" onClick={openAddModal}>Add customer</button></div></div>
        {customers.length === 0 ? <p className="muted">No customers found.</p> : (
          <div className="table-wrap"><table>
            <thead><tr><th>Name</th><th>Company</th><th>Email</th><th>UID</th><th></th></tr></thead>
            <tbody>{customers.map((customer) => (
              <tr key={customer.id}>
                <td>{customer.name}</td><td>{customer.companyName || '—'}</td><td>{customer.email}</td>
                <td className="uid">{customer.authId}</td><td><button className="icon-button" type="button" onClick={() => edit(customer)} aria-label={`Edit ${customer.name}`} title="Edit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4l10.5-10.5a2.8 2.8 0 0 0-4-4L4 16v4Z M13.5 6.5l4 4" /></svg></button></td>
              </tr>
            ))}</tbody>
          </table></div>
        )}
      </section>
      {modalOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeModal() }}>
          <section className="modal" role="dialog" aria-modal="true" aria-labelledby="customer-modal-title">
            <div className="modal-heading"><h2 id="customer-modal-title">{editingId ? 'Edit customer' : 'Add customer'}</h2><button className="modal-close" type="button" onClick={closeModal} aria-label="Close">×</button></div>
            <ErrorNotice error={error} />
            <form className="data-form" onSubmit={submit}>
              <label>Name<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
              <label>Email<input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
              <label>Company<input value={form.companyName} onChange={(event) => setForm({ ...form, companyName: event.target.value })} /></label>
              <label>Phone<input value={form.phoneNumber} onChange={(event) => setForm({ ...form, phoneNumber: event.target.value })} /></label>
              {!editingId && <p className="muted">A Firebase account and temporary password will be created and emailed automatically.</p>}
              <div className="form-actions">
                <button className="primary-button" type="submit" disabled={busy}>{editingId ? 'Save changes' : 'Add customer'}</button>
                <button type="button" onClick={closeModal}>Cancel</button>
                {editingId && <button className="danger-button" type="button" onClick={removeCustomer} disabled={busy}>Delete customer</button>}
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  )
}

function ProjectsPage({ onOpenTimeline }) {
  const [projects, setProjects] = useState([])
  const [customers, setCustomers] = useState([])
  const [form, setForm] = useState(emptyProject)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function load() {
    setError('')
    try {
      const [projectResponse, customerResponse] = await Promise.all([listProjects(dataConnect), listCustomers(dataConnect)])
      setProjects(projectResponse.data.projects)
      setCustomers(customerResponse.data.customers)
    } catch (loadError) {
      setError(loadError.message)
    }
  }

  useEffect(() => { load() }, [])

  function edit(project) {
    setEditingId(project.id)
    setForm({
      title: project.title || '',
      status: project.status || 'PLANNED',
      customerId: project.customer.id,
      description: project.description || '',
      startDate: project.startDate || '',
      endDate: project.endDate || '',
    })
  }

  async function submit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      if (editingId) {
        await updateProject(dataConnect, {
          id: editingId,
          title: form.title,
          status: form.status,
          description: form.description || null,
          startDate: form.startDate || null,
          endDate: form.endDate || null,
        })
      } else {
        await createProject(dataConnect, { title: form.title, status: form.status, customerId: form.customerId })
        if (form.description || form.startDate || form.endDate) {
          const created = (await listProjects(dataConnect)).data.projects.find((project) =>
            project.title === form.title && project.customer.id === form.customerId)
          if (created) {
            await updateProject(dataConnect, {
              id: created.id,
              description: form.description || null,
              startDate: form.startDate || null,
              endDate: form.endDate || null,
            })
          }
        }
      }
      setForm(emptyProject)
      setEditingId(null)
      await load()
    } catch (submitError) {
      setError(submitError.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="management-layout">
      <section className="panel">
        <div className="panel-heading"><h2>{editingId ? 'Edit project' : 'Add project'}</h2></div>
        <ErrorNotice error={error} />
        <form className="data-form" onSubmit={submit}>
          <label>Title<input required value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} /></label>
          <label>Customer<select required disabled={Boolean(editingId)} value={form.customerId} onChange={(event) => setForm({ ...form, customerId: event.target.value })}><option value="">Select customer</option>{customers.map((customer) => <option key={customer.id} value={customer.id}>{customer.name}</option>)}</select></label>
          <label>Status<select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}><option>PLANNED</option><option>IN_PROGRESS</option><option>ON_HOLD</option><option>COMPLETED</option></select></label>
          <label>Start date<input type="date" value={form.startDate} onChange={(event) => setForm({ ...form, startDate: event.target.value })} /></label>
          <label>End date<input type="date" value={form.endDate} onChange={(event) => setForm({ ...form, endDate: event.target.value })} /></label>
          <label>Description<textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label>
          <div className="form-actions">
            <button className="primary-button" type="submit" disabled={busy}>{editingId ? 'Save changes' : 'Add project'}</button>
            {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(emptyProject) }}>Cancel</button>}
          </div>
        </form>
      </section>
      <section className="panel table-panel">
        <div className="panel-heading"><h2>Projects</h2><button type="button" onClick={load}>Refresh</button></div>
        {projects.length === 0 ? <p className="muted">No projects found.</p> : (
          <div className="table-wrap"><table>
            <thead><tr><th>Project</th><th>Customer</th><th>Status</th><th>Dates</th><th></th></tr></thead>
            <tbody>{projects.map((project) => (
              <tr key={project.id}>
                <td>{project.title}</td><td>{project.customer.name}</td><td><span className="status">{project.status}</span></td>
                <td>{project.startDate || '—'} → {project.endDate || '—'}</td>
                <td className="row-actions"><button type="button" onClick={() => onOpenTimeline(project)}>Timeline</button><button type="button" onClick={() => edit(project)}>Edit</button></td>
              </tr>
            ))}</tbody>
          </table></div>
        )}
      </section>
    </div>
  )
}

function TimelinePage({ initialProject }) {
  const [projects, setProjects] = useState([])
  const [milestones, setMilestones] = useState([])
  const [projectId, setProjectId] = useState(initialProject?.id || '')
  const [form, setForm] = useState(emptyMilestone)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  async function load() {
    setError('')
    try {
      const [projectResponse, milestoneResponse] = await Promise.all([listProjects(dataConnect), listMilestones(dataConnect)])
      setProjects(projectResponse.data.projects)
      setMilestones(milestoneResponse.data.milestones)
    } catch (loadError) {
      setError(loadError.message)
    }
  }

  useEffect(() => { load() }, [])

  const visibleMilestones = milestones.filter((milestone) => milestone.project.id === projectId)
  const selectedProject = projects.find((project) => project.id === projectId)

  function edit(milestone) {
    setEditingId(milestone.id)
    setForm({ title: milestone.title || '', dueDate: milestone.dueDate || '', status: milestone.status || 'PLANNED', description: milestone.description || '' })
  }

  async function submit(event) {
    event.preventDefault()
    setError('')
    try {
      if (editingId) {
        await updateMilestone(dataConnect, { id: editingId, title: form.title, dueDate: form.dueDate, status: form.status, description: form.description || null })
      } else {
        await createMilestone(dataConnect, { title: form.title, dueDate: form.dueDate, projectId, status: form.status })
        if (form.description) {
          const all = (await listMilestones(dataConnect)).data.milestones
          const created = all.find((milestone) => milestone.project.id === projectId && milestone.title === form.title)
          if (created) await updateMilestone(dataConnect, { id: created.id, description: form.description })
        }
      }
      setForm(emptyMilestone)
      setEditingId(null)
      await load()
    } catch (submitError) {
      setError(submitError.message)
    }
  }

  return (
    <div>
      <section className="panel timeline-selector">
        <label>Project<select value={projectId} onChange={(event) => { setProjectId(event.target.value); setEditingId(null); setForm(emptyMilestone) }}><option value="">Select project</option>{projects.map((project) => <option key={project.id} value={project.id}>{project.title}</option>)}</select></label>
      </section>
      <ErrorNotice error={error} />
      {projectId ? (
        <div className="management-layout timeline-layout">
          <section className="panel">
            <div className="panel-heading"><h2>{editingId ? 'Edit milestone' : 'Add milestone'}</h2></div>
            <form className="data-form" onSubmit={submit}>
              <label>Title<input required value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} /></label>
              <label>Due date<input required type="date" value={form.dueDate} onChange={(event) => setForm({ ...form, dueDate: event.target.value })} /></label>
              <label>Status<select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}><option>PLANNED</option><option>ON_TRACK</option><option>AT_RISK</option><option>COMPLETED</option></select></label>
              <label>Description<textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label>
              <div className="form-actions"><button className="primary-button" type="submit">{editingId ? 'Save changes' : 'Add milestone'}</button>{editingId && <button type="button" onClick={() => { setEditingId(null); setForm(emptyMilestone) }}>Cancel</button>}</div>
            </form>
          </section>
          <section className="panel timeline-panel">
            <div className="panel-heading"><div><p className="eyebrow">Timeline</p><h2>{selectedProject?.title}</h2></div><button type="button" onClick={load}>Refresh</button></div>
            {visibleMilestones.length === 0 ? <p className="muted">No milestones for this project.</p> : (
              <div className="timeline">
                {[...visibleMilestones].sort((a, b) => a.dueDate.localeCompare(b.dueDate)).map((milestone) => (
                  <article className="timeline-item" key={milestone.id}>
                    <div className="timeline-dot" />
                    <div><div className="timeline-title"><h3>{milestone.title}</h3><span className="status">{milestone.status}</span></div><p>{milestone.description || 'No description'}</p><small>Due {milestone.dueDate}</small></div>
                    <button type="button" onClick={() => edit(milestone)}>Edit</button>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      ) : <section className="panel"><p className="muted">Select a project to view and edit its timeline.</p></section>}
    </div>
  )
}

function InvoicesPage() {
  const [customers, setCustomers] = useState([])
  const [projects, setProjects] = useState([])
  const [timeEntries, setTimeEntries] = useState([])
  const [invoices, setInvoices] = useState([])
  const [customerId, setCustomerId] = useState('')
  const [projectId, setProjectId] = useState('')
  const [selected, setSelected] = useState({})
  const [defaultRate, setDefaultRate] = useState('150')
  const [invoiceNumber, setInvoiceNumber] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [currency, setCurrency] = useState('USD')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function load() {
    setError('')
    try {
      const [customerResponse, projectResponse, timeEntryResponse, invoiceResponse] = await Promise.all([
        listCustomers(dataConnect),
        listProjects(dataConnect),
        listTimeEntries(dataConnect),
        listInvoices(dataConnect),
      ])
      setCustomers(customerResponse.data.customers)
      setProjects(projectResponse.data.projects)
      setTimeEntries(timeEntryResponse.data.timeEntries)
      setInvoices(invoiceResponse.data.invoices)
    } catch (loadError) {
      setError(loadError.message)
    }
  }

  useEffect(() => { load() }, [])

  function entryProjectId(entry) {
    return entry.project?.id || entry.milestone?.project?.id || ''
  }

  const eligibleEntries = timeEntries.filter((entry) => entryProjectId(entry) === projectId)
  const selectedEntries = eligibleEntries.filter((entry) => selected[entry.id])
  const total = selectedEntries.reduce((sum, entry) => {
    const rate = Number(selected[entry.id]?.rate || 0)
    return sum + entry.hours * rate
  }, 0)

  function chooseProject(nextProjectId) {
    setProjectId(nextProjectId)
    setSelected({})
    const project = projects.find((item) => item.id === nextProjectId)
    setCustomerId(project?.customer.id || '')
  }

  function toggleEntry(entry) {
    setSelected((current) => {
      if (current[entry.id]) {
        const next = { ...current }
        delete next[entry.id]
        return next
      }
      const rate = entry.hourlyRateApplied ?? Number(defaultRate)
      return { ...current, [entry.id]: { rate: String(rate || 0) } }
    })
  }

  async function createInvoiceFromEntries(event) {
    event.preventDefault()
    if (!customerId || !projectId) {
      setError('Select a customer and project.')
      return
    }
    if (selectedEntries.length === 0) {
      setError('Select at least one time entry.')
      return
    }
    setBusy(true)
    setError('')
    let invoiceId = null
    try {
      const invoiceResponse = await createInvoice(dataConnect, {
        totalAmount: total,
        status: 'DRAFT',
        customerId,
        projectId,
        dueDate: dueDate || null,
        currency,
        invoiceNumber: invoiceNumber || null,
        notes: notes || null,
      })
      invoiceId = invoiceResponse.data.invoice_insert.id
      for (const entry of selectedEntries) {
        const rate = Number(selected[entry.id].rate)
        await createInvoiceLine(dataConnect, {
          invoiceId,
          description: `${entry.date}: ${entry.workDescription}${entry.milestone ? ` (${entry.milestone.title})` : ''}`,
          quantity: entry.hours,
          unitAmount: rate,
          amount: entry.hours * rate,
          timeEntryId: entry.id,
        })
      }
      setSelected({})
      setInvoiceNumber('')
      setDueDate('')
      setNotes('')
      await load()
    } catch (createError) {
      if (invoiceId) {
        try {
          await deleteInvoice(dataConnect, { id: invoiceId })
        } catch {
          // Preserve the original invoice creation error if rollback fails.
        }
      }
      setError(createError.message)
    } finally {
      setBusy(false)
    }
  }

  const projectOptions = projects.filter((project) => !customerId || project.customer.id === customerId)

  return (
    <div className="invoice-layout">
      <section className="panel">
        <div className="panel-heading"><div><p className="eyebrow">Create invoice</p><h2>Bill time entries</h2></div></div>
        <ErrorNotice error={error} />
        <form className="data-form" onSubmit={createInvoiceFromEntries}>
          <div className="invoice-fields">
            <label>Customer<select value={customerId} onChange={(event) => { setCustomerId(event.target.value); setProjectId(''); setSelected({}) }}><option value="">Select customer</option>{customers.map((customer) => <option key={customer.id} value={customer.id}>{customer.name}</option>)}</select></label>
            <label>Project<select required value={projectId} onChange={(event) => chooseProject(event.target.value)}><option value="">Select project</option>{projectOptions.map((project) => <option key={project.id} value={project.id}>{project.title}</option>)}</select></label>
            <label>Invoice number<input value={invoiceNumber} onChange={(event) => setInvoiceNumber(event.target.value)} placeholder="Optional" /></label>
            <label>Due date<input type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} /></label>
            <label>Currency<select value={currency} onChange={(event) => setCurrency(event.target.value)}><option>USD</option><option>CAD</option><option>EUR</option><option>GBP</option></select></label>
            <label>Default hourly rate<input type="number" min="0" step="0.01" value={defaultRate} onChange={(event) => setDefaultRate(event.target.value)} /></label>
          </div>
          <label>Notes<textarea value={notes} onChange={(event) => setNotes(event.target.value)} /></label>
          <div className="time-entry-picker">
            <div className="picker-heading"><h3>Time entries</h3><strong>{eligibleEntries.length} available</strong></div>
            {eligibleEntries.length === 0 ? <p className="muted">No time entries for this project.</p> : eligibleEntries.map((entry) => (
              <div className={`time-entry-row ${selected[entry.id] ? 'selected' : ''}`} key={entry.id}>
                <input type="checkbox" checked={Boolean(selected[entry.id])} onChange={() => toggleEntry(entry)} aria-label={`Select ${entry.workDescription}`} />
                <div className="entry-description"><strong>{entry.workDescription}</strong><span>{entry.date}{entry.milestone ? ` · ${entry.milestone.title}` : ''}</span></div>
                <div className="entry-hours">{entry.hours} h</div>
                {selected[entry.id] && <label className="entry-rate">Rate<input type="number" min="0" step="0.01" value={selected[entry.id].rate} onChange={(event) => setSelected((current) => ({ ...current, [entry.id]: { rate: event.target.value } }))} /></label>}
              </div>
            ))}
          </div>
          <div className="invoice-total"><span>Invoice total</span><strong>{currency} {total.toFixed(2)}</strong></div>
          <div className="form-actions"><button className="primary-button" type="submit" disabled={busy}>{busy ? 'Creating...' : 'Create draft invoice'}</button></div>
        </form>
      </section>
      <section className="panel invoice-list">
        <div className="panel-heading"><h2>Invoices</h2><button type="button" onClick={load}>Refresh</button></div>
        {invoices.length === 0 ? <p className="muted">No invoices found.</p> : (
          <div className="table-wrap"><table><thead><tr><th>Invoice</th><th>Customer</th><th>Project</th><th>Status</th><th>Total</th></tr></thead><tbody>{invoices.map((invoice) => (
            <tr key={invoice.id}><td>{invoice.invoiceNumber || invoice.id}</td><td>{invoice.customer.name}</td><td>{invoice.project.title}</td><td><span className="status">{invoice.status}</span></td><td>{invoice.currency || 'USD'} {invoice.totalAmount.toFixed(2)}</td></tr>
          ))}</tbody></table></div>
        )}
      </section>
    </div>
  )
}

function AppShell({ user }) {
  const [activeSection, setActiveSection] = useState('Customers')
  const [timelineProject, setTimelineProject] = useState(null)
  const sections = ['Customers', 'Projects', 'Project timelines', 'Invoices', 'Staff accounts']

  function openTimeline(project) {
    setTimelineProject(project)
    setActiveSection('Project timelines')
  }

  async function logout() {
    await signOut(auth)
  }

  return (
    <div className="app-shell">
      <aside><strong>CPB</strong><nav aria-label="Staff navigation">{sections.map((section) => <button key={section} className={activeSection === section ? 'active' : ''} type="button" onClick={() => setActiveSection(section)}>{section}</button>)}</nav></aside>
      <div className="workspace">
        <header><div><p className="eyebrow">Staff workspace</p><h1>{activeSection}</h1></div><div className="account"><span>{user.email}</span><button type="button" onClick={logout}>Sign out</button></div></header>
        <main>
          {activeSection === 'Customers' && <CustomersPage />}
          {activeSection === 'Projects' && <ProjectsPage onOpenTimeline={openTimeline} />}
          {activeSection === 'Project timelines' && <TimelinePage initialProject={timelineProject} />}
          {activeSection === 'Invoices' && <InvoicesPage />}
          {activeSection === 'Staff accounts' && <StaffAccountsPage />}
        </main>
      </div>
    </div>
  )
}

function StaffAccountsPage() {
  const [accounts, setAccounts] = useState([])
  const [form, setForm] = useState({email: '', displayName: ''})
  const [editing, setEditing] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [busy, setBusy] = useState(false)

  async function load() {
    setError('')
    try {
      const response = await httpsCallable(functions, 'listStaffAccounts')({})
      setAccounts(response.data.users)
    } catch (loadError) {
      setError(loadError.message)
    }
  }

  useEffect(() => { load() }, [])

  async function submit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    setSuccess('')
    try {
      if (editing) {
        await httpsCallable(functions, 'updateStaffAccount')({
          uid: editing.uid,
          email: form.email,
          displayName: form.displayName,
          disabled: editing.disabled,
        })
        setSuccess('Staff account updated.')
        setEditing(null)
      } else {
        await httpsCallable(functions, 'provisionStaffAccount')({
          email: form.email,
          displayName: form.displayName,
        })
        setSuccess('Staff account created. Account credentials were emailed.')
      }
      setForm({email: '', displayName: ''})
      setModalOpen(false)
      await load()
    } catch (submitError) {
      setError(submitError.message)
    } finally {
      setBusy(false)
    }
  }

  async function setDisabled(account, disabled) {
    setError('')
    setSuccess('')
    try {
      await httpsCallable(functions, 'updateStaffAccount')({
        uid: account.uid,
        disabled,
      })
      setSuccess(disabled ? 'Staff account disabled.' : 'Staff account enabled.')
      await load()
    } catch (updateError) {
      setError(updateError.message)
    }
  }

  async function sendReset(account) {
    setError('')
    setSuccess('')
    try {
      await httpsCallable(functions, 'sendStaffPasswordReset')({uid: account.uid})
      setSuccess(`Password reset email sent to ${account.email}.`)
    } catch (resetError) {
      setError(resetError.message)
    }
  }

  async function remove(account) {
    if (!window.confirm(`Remove staff account ${account.email}?`)) return
    setError('')
    setSuccess('')
    try {
      await httpsCallable(functions, 'deleteStaffAccount')({uid: account.uid})
      setSuccess('Staff account removed.')
      await load()
    } catch (removeError) {
      setError(removeError.message)
    }
  }

  function edit(account) {
    setEditing(account)
    setForm({email: account.email, displayName: account.displayName})
    setModalOpen(true)
  }

  function openAddModal() {
    setEditing(null)
    setForm({email: '', displayName: ''})
    setError('')
    setModalOpen(true)
  }

  function closeModal() {
    setModalOpen(false)
    setEditing(null)
    setForm({email: '', displayName: ''})
    setError('')
  }

  return (
    <div className="staff-accounts-layout">
      <section className="panel table-panel">
        <div className="panel-heading"><h2>Staff accounts</h2><div className="table-actions"><button type="button" onClick={load}>Refresh</button><button className="primary-button" type="button" onClick={openAddModal}>Add staff account</button></div></div>
        <ErrorNotice error={error} />
        {success && <div className="notice">{success}</div>}
        {accounts.length === 0 ? <p className="muted">No staff accounts found.</p> : (
          <div className="table-wrap"><table><thead><tr><th>Name</th><th>Email</th><th>Status</th><th>Actions</th></tr></thead><tbody>{accounts.map((account) => (
            <tr key={account.uid}><td>{account.displayName || '—'}</td><td>{account.email}</td><td>{account.disabled ? 'Disabled' : 'Active'}</td><td className="row-actions staff-action-buttons">
              <button className="icon-button" type="button" onClick={() => edit(account)} aria-label={`Edit ${account.email}`} title="Edit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4l10.5-10.5a2.8 2.8 0 0 0-4-4L4 16v4Z M13.5 6.5l4 4" /></svg></button>
              <button className="icon-button reset" type="button" onClick={() => sendReset(account)} aria-label={`Reset password for ${account.email}`} title="Reset password"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.34 5.66M20 4v7h-7" /></svg></button>
              <button className={`icon-button ${account.disabled ? 'enable' : 'disable'}`} type="button" onClick={() => setDisabled(account, !account.disabled)} aria-label={account.disabled ? `Enable ${account.email}` : `Disable ${account.email}`} title={account.disabled ? 'Enable account' : 'Disable account'}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M5.6 18.4 18.4 5.6" /></svg></button>
              <button className="icon-button danger" type="button" onClick={() => remove(account)} aria-label={`Remove ${account.email}`} title="Remove"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5" /></svg></button>
            </td></tr>
          ))}</tbody></table></div>
        )}
      </section>
      {modalOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {if (event.target === event.currentTarget) closeModal()}}>
          <section className="modal" role="dialog" aria-modal="true" aria-labelledby="staff-modal-title">
            <div className="modal-heading"><h2 id="staff-modal-title">{editing ? 'Edit staff account' : 'Add staff account'}</h2><button className="modal-close" type="button" onClick={closeModal} aria-label="Close">×</button></div>
            <ErrorNotice error={error} />
            <form className="data-form" onSubmit={submit}>
              <label>Name<input required value={form.displayName} onChange={(event) => setForm({...form, displayName: event.target.value})} /></label>
              <label>Email<input required type="email" value={form.email} onChange={(event) => setForm({...form, email: event.target.value})} /></label>
              <div className="form-actions">
                <button className="primary-button" type="submit" disabled={busy}>{editing ? 'Save changes' : 'Add staff account'}</button>
                <button type="button" onClick={closeModal}>Cancel</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  )
}

function CustomerProjectsPage() {
  const [projects, setProjects] = useState([])
  const [error, setError] = useState('')

  async function load() {
    setError('')
    try {
      const response = await myProjects(dataConnect)
      setProjects(response.data.projects)
    } catch (loadError) {
      setError(loadError.message)
    }
  }

  useEffect(() => { load() }, [])

  return (
    <div>
      <ErrorNotice error={error} />
      {projects.length === 0 ? <section className="panel"><p className="muted">No projects are assigned to your account.</p></section> : (
        <div className="project-card-grid">{projects.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="project-card-heading"><h2>{project.title}</h2><span className="status">{project.status}</span></div>
            <p>{project.description || 'No project description.'}</p>
            <div className="project-dates"><span>{project.startDate || 'Start not set'}</span><span>{project.endDate || 'End not set'}</span></div>
          </article>
        ))}</div>
      )}
    </div>
  )
}

function CustomerTimelinePage() {
  const [projects, setProjects] = useState([])
  const [milestones, setMilestones] = useState([])
  const [projectId, setProjectId] = useState('')
  const [error, setError] = useState('')

  async function load() {
    setError('')
    try {
      const [projectResponse, milestoneResponse] = await Promise.all([myProjects(dataConnect), myMilestones(dataConnect)])
      setProjects(projectResponse.data.projects)
      setMilestones(milestoneResponse.data.milestones)
      if (!projectId && projectResponse.data.projects.length > 0) setProjectId(projectResponse.data.projects[0].id)
    } catch (loadError) {
      setError(loadError.message)
    }
  }

  useEffect(() => { load() }, [])

  const visible = milestones.filter((milestone) => milestone.project.id === projectId)
  const project = projects.find((item) => item.id === projectId)

  return (
    <div>
      <ErrorNotice error={error} />
      <section className="panel timeline-selector"><label>Project<select value={projectId} onChange={(event) => setProjectId(event.target.value)}><option value="">Select project</option>{projects.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label></section>
      {!projectId ? <section className="panel"><p className="muted">Select a project to view its timeline.</p></section> : (
        <section className="panel timeline-panel">
          <div className="panel-heading"><div><p className="eyebrow">Timeline</p><h2>{project?.title}</h2></div></div>
          {visible.length === 0 ? <p className="muted">No milestones have been published for this project.</p> : (
            <div className="timeline">{[...visible].sort((a, b) => a.dueDate.localeCompare(b.dueDate)).map((milestone) => (
              <article className="timeline-item customer-timeline-item" key={milestone.id}>
                <div className="timeline-dot" />
                <div><div className="timeline-title"><h3>{milestone.title}</h3><span className="status">{milestone.status}</span></div><p>{milestone.description || 'No milestone description.'}</p><small>Due {milestone.dueDate}</small></div>
              </article>
            ))}</div>
          )}
        </section>
      )}
    </div>
  )
}

function CustomerInvoicesPage() {
  const [invoices, setInvoices] = useState([])
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [paypalReady, setPaypalReady] = useState(false)

  useEffect(() => {
    if (!import.meta.env.VITE_PAYPAL_CLIENT_ID) return
    if (window.paypal) {
      setPaypalReady(true)
      return
    }
    const script = document.createElement('script')
    script.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(import.meta.env.VITE_PAYPAL_CLIENT_ID)}&currency=USD&intent=capture`
    script.onload = () => setPaypalReady(true)
    document.head.appendChild(script)
  }, [])

  function renderPayPalButtons(invoiceId, containerId) {
    if (!paypalReady || !window.paypal) return
    const container = document.getElementById(containerId)
    if (!container || container.dataset.rendered === 'true') return
    container.dataset.rendered = 'true'
    window.paypal.Buttons({
      createOrder: async () => {
        const result = await httpsCallable(functions, 'createPayPalOrder')({ invoiceId })
        return result.data.orderId
      },
      onApprove: async (data) => {
        setError('')
        try {
          await httpsCallable(functions, 'capturePayPalOrder')({
            orderId: data.orderID,
            invoiceId,
          })
          setSuccess('Payment captured successfully.')
          await load()
        } catch (captureError) {
          setError(captureError.message)
        }
      },
      onError: (paypalError) => setError(paypalError?.message || 'PayPal checkout failed.')
    }).render(`#${containerId}`)
  }

  async function load() {
    setError('')
    try {
      const response = await myInvoices(dataConnect)
      setInvoices(response.data.invoices)
    } catch (loadError) {
      setError(loadError.message)
    }
  }

  useEffect(() => { load() }, [])

  useEffect(() => {
    invoices.forEach((invoice) => {
      if (invoice.status !== 'PAID') renderPayPalButtons(invoice.id, `paypal-${invoice.id}`)
    })
  }, [invoices, paypalReady])

  return (
    <div>
      <ErrorNotice error={error} />
      {success && <div className="notice">{success}</div>}
      <section className="panel">
        <div className="panel-heading"><h2>Invoices</h2><button type="button" onClick={load}>Refresh</button></div>
        {invoices.length === 0 ? <p className="muted">No invoices are available for your account.</p> : (
          <div className="table-wrap"><table><thead><tr><th>Invoice</th><th>Project</th><th>Due</th><th>Status</th><th>Total</th><th></th></tr></thead><tbody>{invoices.map((invoice) => (
            <tr key={invoice.id}><td>{invoice.invoiceNumber || invoice.id}</td><td>{invoice.project.title}</td><td>{invoice.dueDate || '—'}</td><td><span className="status">{invoice.status}</span></td><td>{invoice.currency || 'USD'} {invoice.totalAmount.toFixed(2)}</td><td>{invoice.status !== 'PAID' ? <div id={`paypal-${invoice.id}`} className="paypal-buttons" /> : 'Paid'}</td></tr>
          ))}</tbody></table></div>
        )}
      </section>
    </div>
  )
}

function CustomerPortal({ user, customer }) {
  const [activeSection, setActiveSection] = useState('Projects')
  const sections = ['Projects', 'Timeline', 'Invoices']

  async function logout() {
    await signOut(auth)
  }

  return (
    <div className="app-shell">
      <aside><strong>CPB</strong><nav aria-label="Customer portal">{sections.map((section) => <button key={section} className={activeSection === section ? 'active' : ''} type="button" onClick={() => setActiveSection(section)}>{section}</button>)}</nav></aside>
      <div className="workspace">
        <header><div><p className="eyebrow">Customer portal</p><h1>{activeSection}</h1></div><div className="account"><span>{customer?.name || user.email}</span><button type="button" onClick={logout}>Sign out</button></div></header>
        <main>
          {activeSection === 'Projects' && <CustomerProjectsPage />}
          {activeSection === 'Timeline' && <CustomerTimelinePage />}
          {activeSection === 'Invoices' && <CustomerInvoicesPage />}
        </main>
      </div>
    </div>
  )
}

function App() {
  const [user, setUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(Boolean(auth))
  const [message, setMessage] = useState('')
  const [portal, setPortal] = useState(null)
  const [customer, setCustomer] = useState(null)
  const [forcePasswordChange, setForcePasswordChange] = useState(false)

  useEffect(() => {
    if (!auth) return undefined
    return onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser)
      if (!nextUser) {
        setPortal(null)
        setCustomer(null)
        setAuthLoading(false)
        return
      }
      const token = await nextUser.getIdTokenResult()
      setForcePasswordChange(token.claims.forcePasswordChange === true)
      if (token.claims.staff === true) {
        setPortal('staff')
        setCustomer(null)
        setAuthLoading(false)
        return
      }
      try {
        const response = await getCustomerByAuthId(dataConnect, { authId: nextUser.uid })
        if (response.data.customers.length > 0) {
          setCustomer(response.data.customers[0])
          setPortal('customer')
        } else {
          setCustomer(null)
          setPortal('unlinked')
        }
      } catch (resolveError) {
        setMessage(resolveError.message)
        setPortal('unlinked')
      } finally {
        setAuthLoading(false)
      }
    })
  }, [])

  if (authLoading) return <main className="login-page"><p>Loading...</p></main>
  if (!auth) return <Login onMessage={setMessage} />
  if (!user) return <><Login onMessage={setMessage} />{message && <div className="floating-message" role="alert">{message}</div>}</>
  if (forcePasswordChange) return <PasswordChangeGate user={user} onChanged={() => setForcePasswordChange(false)} />
  if (portal === 'staff') return <AppShell user={user} />
  if (portal === 'customer') return <CustomerPortal user={user} customer={customer} />
  return <main className="login-page"><section className="login-card"><p className="eyebrow">Account setup required</p><h1>Customer account not linked</h1><p>Ask an administrator to link this sign-in to a customer record.</p>{message && <p>{message}</p>}<button type="button" onClick={() => signOut(auth)}>Sign out</button></section></main>
}

export default App
