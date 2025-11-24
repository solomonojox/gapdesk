export interface UserData {
  id: string;
  fullName: string;
  email: string;
  role: string;
  companyId: string;
}

export interface AuthContextType {
    isAuthenticated: boolean;
    user: UserData | null;
    login: (token: string) => void;
    logout: () => void;
}