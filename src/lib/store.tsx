import React, { createContext, useContext, useState, useEffect } from 'react'
import { Contact, Company, Deal, Task, Activity } from './types'

interface CRMContextType {
  contacts: Contact[]
  companies: Company[]
  deals: Deal[]
  tasks: Task[]
  activities: Activity[]
  addContact: (contact: Omit<Contact, 'id'>) => void
  updateContact: (id: string, contact: Partial<Contact>) => void
  deleteContact: (id: string) => void
  addCompany: (company: Omit<Company, 'id'>) => void
  updateCompany: (id: string, company: Partial<Company>) => void
  deleteCompany: (id: string) => void
  addDeal: (deal: Omit<Deal, 'id'>) => void
  updateDeal: (id: string, deal: Partial<Deal>) => void
  deleteDeal: (id: string) => void
  addTask: (task: Omit<Task, 'id'>) => void
  updateTask: (id: string, task: Partial<Task>) => void
  deleteTask: (id: string) => void
  toggleTaskCompletion: (id: string) => void
}

const CRMContext = createContext<CRMContextType | undefined>(undefined)

// Mock Data
const initialContacts: Contact[] = [
  {
    id: '1',
    name: 'Ana Silva',
    email: 'ana.silva@techcorp.com',
    phone: '(11) 99999-1111',
    companyId: '1',
    role: 'CTO',
    lastActivity: '2023-10-25T10:00:00Z',
  },
  {
    id: '2',
    name: 'Carlos Souza',
    email: 'carlos@inovacao.com',
    phone: '(21) 98888-2222',
    companyId: '2',
    role: 'Gerente de Projetos',
    lastActivity: '2023-10-24T14:30:00Z',
  },
  {
    id: '3',
    name: 'Mariana Costa',
    email: 'mariana@varejo.com.br',
    phone: '(31) 97777-3333',
    companyId: '3',
    role: 'Diretora de Compras',
    lastActivity: '2023-10-26T09:15:00Z',
  },
]

const initialCompanies: Company[] = [
  {
    id: '1',
    name: 'TechCorp',
    industry: 'Tecnologia',
    website: 'techcorp.com',
    phone: '(11) 3333-4444',
    address: 'Av. Paulista, 1000, SP',
  },
  {
    id: '2',
    name: 'Inovação Ltda',
    industry: 'Consultoria',
    website: 'inovacao.com',
    phone: '(21) 2222-5555',
    address: 'Rua do Ouvidor, 50, RJ',
  },
  {
    id: '3',
    name: 'Varejo Brasil',
    industry: 'Varejo',
    website: 'varejobrasil.com.br',
    phone: '(31) 4444-6666',
    address: 'Av. Afonso Pena, 200, MG',
  },
]

const initialDeals: Deal[] = [
  {
    id: '1',
    title: 'Licença Enterprise',
    value: 50000,
    stage: 'negociacao',
    companyId: '1',
    contactId: '1',
    expectedCloseDate: '2023-11-15',
    owner: 'Eu',
  },
  {
    id: '2',
    title: 'Consultoria Q4',
    value: 15000,
    stage: 'proposta',
    companyId: '2',
    contactId: '2',
    expectedCloseDate: '2023-11-01',
    owner: 'Eu',
  },
  {
    id: '3',
    title: 'Renovação Anual',
    value: 120000,
    stage: 'fechado-ganho',
    companyId: '3',
    contactId: '3',
    expectedCloseDate: '2023-10-20',
    owner: 'Eu',
  },
  {
    id: '4',
    title: 'Novo Projeto Web',
    value: 25000,
    stage: 'qualificacao',
    companyId: '2',
    contactId: '2',
    expectedCloseDate: '2023-12-01',
    owner: 'Eu',
  },
]

const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Enviar proposta revisada',
    dueDate: '2023-10-27',
    completed: false,
    priority: 'alta',
    relatedTo: { type: 'deal', id: '1' },
  },
  {
    id: '2',
    title: 'Agendar reunião de kickoff',
    dueDate: '2023-10-28',
    completed: false,
    priority: 'media',
    relatedTo: { type: 'company', id: '2' },
  },
  {
    id: '3',
    title: 'Follow-up contrato',
    dueDate: '2023-10-26',
    completed: true,
    priority: 'alta',
    relatedTo: { type: 'contact', id: '3' },
  },
]

const initialActivities: Activity[] = [
  {
    id: '1',
    type: 'call',
    content: 'Ligação com Ana Silva sobre requisitos.',
    timestamp: '2023-10-25T10:00:00Z',
    userId: 'user1',
  },
  {
    id: '2',
    type: 'email',
    content: 'Proposta enviada para Carlos Souza.',
    timestamp: '2023-10-24T14:30:00Z',
    userId: 'user1',
  },
]

export const CRMProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [contacts, setContacts] = useState<Contact[]>(initialContacts)
  const [companies, setCompanies] = useState<Company[]>(initialCompanies)
  const [deals, setDeals] = useState<Deal[]>(initialDeals)
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [activities, setActivities] = useState<Activity[]>(initialActivities)

  const addContact = (contact: Omit<Contact, 'id'>) => {
    const newContact = {
      ...contact,
      id: Math.random().toString(36).substr(2, 9),
    }
    setContacts([...contacts, newContact])
  }

  const updateContact = (id: string, contact: Partial<Contact>) => {
    setContacts(contacts.map((c) => (c.id === id ? { ...c, ...contact } : c)))
  }

  const deleteContact = (id: string) => {
    setContacts(contacts.filter((c) => c.id !== id))
  }

  const addCompany = (company: Omit<Company, 'id'>) => {
    const newCompany = {
      ...company,
      id: Math.random().toString(36).substr(2, 9),
    }
    setCompanies([...companies, newCompany])
  }

  const updateCompany = (id: string, company: Partial<Company>) => {
    setCompanies(companies.map((c) => (c.id === id ? { ...c, ...company } : c)))
  }

  const deleteCompany = (id: string) => {
    setCompanies(companies.filter((c) => c.id !== id))
  }

  const addDeal = (deal: Omit<Deal, 'id'>) => {
    const newDeal = { ...deal, id: Math.random().toString(36).substr(2, 9) }
    setDeals([...deals, newDeal])
  }

  const updateDeal = (id: string, deal: Partial<Deal>) => {
    setDeals(deals.map((d) => (d.id === id ? { ...d, ...deal } : d)))
  }

  const deleteDeal = (id: string) => {
    setDeals(deals.filter((d) => d.id !== id))
  }

  const addTask = (task: Omit<Task, 'id'>) => {
    const newTask = { ...task, id: Math.random().toString(36).substr(2, 9) }
    setTasks([...tasks, newTask])
  }

  const updateTask = (id: string, task: Partial<Task>) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, ...task } : t)))
  }

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  const toggleTaskCompletion = (id: string) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    )
  }

  return (
    <CRMContext.Provider
      value={{
        contacts,
        companies,
        deals,
        tasks,
        activities,
        addContact,
        updateContact,
        deleteContact,
        addCompany,
        updateCompany,
        deleteCompany,
        addDeal,
        updateDeal,
        deleteDeal,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskCompletion,
      }}
    >
      {children}
    </CRMContext.Provider>
  )
}

export const useCRM = () => {
  const context = useContext(CRMContext)
  if (context === undefined) {
    throw new Error('useCRM must be used within a CRMProvider')
  }
  return context
}