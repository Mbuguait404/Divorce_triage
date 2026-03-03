// User Types
export type UserRole = 'user' | 'moderator' | 'admin'
export type ParticipationLevel = 'observer' | 'contributor' | 'facilitator'

export interface User {
  id: string
  email: string
  alias: string
  role: UserRole
  participationLevel: ParticipationLevel
  topicsOfInterest: string[]
  createdAt: Date
  updatedAt: Date
}

// Story Types
export type StoryStatus = 'draft' | 'published' | 'flagged' | 'removed'
export type StoryCategory =
  | 'Healing'
  | 'Mental Health'
  | 'Co-parenting'
  | 'Finances'
  | 'Dating'
  | 'Legal Process'
  | 'Family Relationships'
  | 'Closure & Moving On'

export interface Story {
  id: string
  userId: string
  title?: string
  content: string
  category: StoryCategory
  status: StoryStatus
  createdAt: Date
  updatedAt: Date
  alias?: string
}

export interface StoryWithAuthor extends Story {
  author: {
    alias: string
    id: string
  }
}

// Event Types
export type EventFormat = 'video' | 'text-only'

export interface Event {
  id: string
  title: string
  description: string
  dateTime: Date
  facilitatorName: string
  facilitatorBio?: string
  facilitatorRole?: string
  format: EventFormat
  isPaid: boolean
  price?: number
  capacity: number
  attendeeCount: number
  createdAt: Date
  updatedAt: Date
}

export interface EventRegistration {
  id: string
  eventId: string
  userId: string
  anonymous: boolean
  registeredAt: Date
}

// Resource Types
export type ProfessionType =
  | 'Therapist'
  | 'Attorney'
  | 'Mediator'
  | 'Financial Advisor'
  | 'Co-parenting Coach'
  | 'Other'

export interface Resource {
  id: string
  name: string
  title: ProfessionType
  specialties: string[]
  credentials: string
  bio?: string
  location?: string
  servesOnline: boolean
  contactEmail: string
  createdAt: Date
}

// Moderation Types
export type ReportReason =
  | 'harassment'
  | 'spam'
  | 'inappropriate'
  | 'identifying_info'
  | 'other'

export type ReportStatus = 'pending' | 'reviewed' | 'actioned' | 'dismissed'

export interface Report {
  id: string
  reason: ReportReason
  contentType: 'story' | 'comment' | 'user'
  contentId: string
  reporterAlias?: string
  description?: string
  status: ReportStatus
  actionTaken?: string
  createdAt: Date
  updatedAt: Date
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  page: number
  pageSize: number
  total: number
  hasMore: boolean
}

// Form Types
export interface JoinFormData {
  email: string
  alias: string
  topicsOfInterest: string[]
  participationLevel: ParticipationLevel
}

export interface StoryFormData {
  title?: string
  content: string
  category: StoryCategory
  anonymous: boolean
}

export interface EventFilters {
  format?: EventFormat
  isPaid?: boolean
  sortBy?: 'date' | 'popularity'
}

// Component Props Types
export interface HeaderProps {
  isAuthenticated?: boolean
  navLinks?: Array<{ label: string; href: string }>
  onSignOut?: () => void
  className?: string
}

export interface FooterProps {
  className?: string
  links?: Array<{ label: string; href: string }>
}

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

// Auth Types
export interface AuthSession {
  user: {
    id: string
    email: string
    alias: string
  }
  expiresAt: number
}
