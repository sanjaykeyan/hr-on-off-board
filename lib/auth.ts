import { auth } from "@clerk/nextjs/server";

export enum UserRole {
  SUPER_ADMIN = "SUPER_ADMIN",
  HR_MANAGER = "HR_MANAGER",
  DEPARTMENT_MANAGER = "DEPARTMENT_MANAGER",
  NEW_EMPLOYEE = "NEW_EMPLOYEE",
}

export async function getCurrentUserRole(): Promise<UserRole | null> {
  const { userId, sessionClaims } = await auth();
  
  if (!userId) return null;
  
  // Get role from Clerk metadata
  const metadata = sessionClaims?.metadata as { role?: string } | undefined;
  const role = metadata?.role;
  
  if (!role || !Object.values(UserRole).includes(role as UserRole)) {
    return UserRole.NEW_EMPLOYEE; // Default role
  }
  
  return role as UserRole;
}

export async function checkRole(allowedRoles: UserRole[]): Promise<boolean> {
  const currentRole = await getCurrentUserRole();
  
  if (!currentRole) return false;
  
  return allowedRoles.includes(currentRole);
}

export async function requireRole(allowedRoles: UserRole[]): Promise<void> {
  const hasRole = await checkRole(allowedRoles);
  
  if (!hasRole) {
    throw new Error("Unauthorized: Insufficient permissions");
  }
}

// Helper functions for common permission checks
export async function isSuperAdmin(): Promise<boolean> {
  return checkRole([UserRole.SUPER_ADMIN]);
}

export async function isHRManager(): Promise<boolean> {
  return checkRole([UserRole.SUPER_ADMIN, UserRole.HR_MANAGER]);
}

export async function isDepartmentManager(): Promise<boolean> {
  return checkRole([
    UserRole.SUPER_ADMIN,
    UserRole.HR_MANAGER,
    UserRole.DEPARTMENT_MANAGER,
  ]);
}

export async function isEmployee(): Promise<boolean> {
  const role = await getCurrentUserRole();
  return role !== null;
}
