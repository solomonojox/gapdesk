export interface AdminUserType {
  fullName: string;
  email: string;
  companyName: string;
  contactPhoneNumber: string;
  companyID: string;
  password: string
}

export interface AdminUserTypeCreate {
  fullName: string;
  email: string;
  contactPhoneNumber: string;
  roleId: string;
  id?: number;
}

export interface AdminUserListType {
  adminUserProfileId: number
  applicationUser: number;
  applicationUserId: string;
  bio: string;
  companyId: string;
  companyName: string;
  companyRegCode: string;
  contactPhoneNumber: string;
  department: string;
  domainName: string;
  email: string;
  fullName: string;
  profileImgUrl: string;
}