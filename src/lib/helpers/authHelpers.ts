
/**
 * Check if the user is authenticated
 * @returns boolean indicating authentication status
 */
export const isAuthenticated = (): boolean => {
  return localStorage.getItem('isAuthenticated') === 'true';
};

/**
 * Get the current user's name
 * @returns User name or null if not authenticated
 */
export const getUserName = (): string | null => {
  return localStorage.getItem('userName');
};

/**
 * Log out the user
 */
export const logoutUser = (): void => {
  localStorage.removeItem('isAuthenticated');
  localStorage.removeItem('userName');
};

/**
 * Mock Google authentication
 * This would be replaced with actual Google OAuth in a real application
 */
export const authenticateWithGoogle = async (): Promise<{ success: boolean, userName?: string }> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Mock successful authentication
  return {
    success: true,
    userName: 'Google User'
  };
};
