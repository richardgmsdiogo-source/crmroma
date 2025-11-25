export type Contact = {
  id: string
  name: string
  email: string
  phone: string
  companyId: string
  role: string
  lastActivity: string
  avatar?: string
}

export type Company = {
  id: string
  name: string
  industry: string
  website: string
  phone: string
  address: string
  logo?: string
}

export type DealStage =
  | 'qualificacao'
  | 'proposta'
  | 'negociacao'
  | 'fechado-ganho'
  | 'fechado-perdido'

export type Deal = {
  id: string
  title: string
  value: number
  stage: DealStage
  companyId: string
  contactId: string
  expectedCloseDate: string
  owner: string
}

export type TaskPriority = 'baixa' | 'media' | 'alta'

export type Task = {
  id: string
  title: string
  description?: string
  dueDate: string
  completed: boolean
  priority: TaskPriority
  relatedTo?: {
    type: 'contact' | 'company' | 'deal'
    id: string
  }
}

export type Activity = {
  id: string
  type: 'note' | 'call' | 'email' | 'meeting' | 'update'
  content: string
  timestamp: string
  userId: string
}