import bcrypt from "bcryptjs";

/**
 * Password Service class for handling password operations
 */
export class PasswordService {
  /**
   * Hash a password
   * @param password - The password to hash
   * @returns The hashed password
   */
  async hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
  }

  /**
   * Compare a password with a hash
   * @param password - The password to compare
   * @param hashedPassword - The hashed password to compare against
   * @returns Whether the password matches the hash
   */
  async comparePassword(
    password: string,
    hashedPassword: string
  ): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
  }
}

// Create a singleton instance
const passwordService = new PasswordService();

// Export instance methods as standalone functions for backward compatibility
export const hashPassword = (password: string): Promise<string> =>
  passwordService.hashPassword(password);

export const comparePassword = (
  password: string,
  hashedPassword: string
): Promise<boolean> =>
  passwordService.comparePassword(password, hashedPassword);

// Export the class for direct usage
export default passwordService;
