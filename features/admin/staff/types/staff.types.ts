
export type StaffStatus = 'pending' | 'active'

export interface Staff {
  id: string
  fullName: string
  username: string
  email: string
  mobile: string
  profileImage: string | null

  role: 'staff'
  status: StaffStatus

  isEmailVerified: boolean
  isLocked: boolean

  createdAt: string
  updatedAt: string
}

export type StaffListResponse = Staff[]

export interface InviteStaffPayload {
  fullName: string
  email: string
  mobile: string
}

export interface InviteStaffResponse {
  id: string
  fullName: string
  email: string
  role: 'staff'
  status: StaffStatus
  message: string
}



export interface DeleteStaffParams {
  id: string
  message?: string
}
