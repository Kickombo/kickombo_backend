/** Which of these addresses are a current avatar or banner (accounts module): the clean-up's last check */
export interface ProfileImageUse {
  inUse(urls: string[]): Promise<Set<string>>;
}
