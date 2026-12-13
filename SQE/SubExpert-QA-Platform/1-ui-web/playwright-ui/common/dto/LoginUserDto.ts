/** Data needed to log in. Using a DTO avoids long lists of loose string arguments. */
export interface LoginUserDto {
  username: string;
  password: string;
}
