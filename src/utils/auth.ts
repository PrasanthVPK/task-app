export interface User {
  name: string;
  email: string;
  password: string; // hashed password
}

export const saveUser = (user: User): void => {
  localStorage.setItem("user", JSON.stringify(user));
};

export const getUser = (): User | null => {
  const data = localStorage.getItem("user");
  return data ? (JSON.parse(data) as User) : null;
};

export const saveToken = (token: string): void => {
  localStorage.setItem("token", token);
};

export const getToken = (): string | null => {
  return localStorage.getItem("token");
};

export const isLoggedIn = (): boolean => {
  return !!getToken();
};

export const logout = (): void => {
  localStorage.removeItem("token");
};
