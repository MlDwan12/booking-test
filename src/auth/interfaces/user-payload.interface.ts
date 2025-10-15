export interface UserPayload {
  id: number;
  email: string;
  tokenType: 'access' | 'refresh';
}
