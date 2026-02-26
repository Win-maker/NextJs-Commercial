import React, { createContext, useCallback, useContext, useState } from "react";

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {

  const [user, setUser] = useState<User | null>(() => {
    // typeof window !== 'undefined' is a safe way to check if you’re in a browser environment.
    if (typeof window !== 'undefined'){
        const storedUser = localStorage.getItem("user")
        return storedUser ? JSON.parse(storedUser) : null
    }
    return null
  });

  const [token, setToken] = useState<string | null>(() => {
    // typeof window !== 'undefined' is a safe way to check if you’re in a browser environment.
   if (typeof window !== 'undefined'){
     const storedToken = localStorage.getItem("token")
    return storedToken
   }
   return null
    
  });

  const login = useCallback(async (email: string, password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (email === "test@example.com" && password === "password") {
      const fakeUser = { id: "1", email, name: "Test User" };
      const fakeToken = "jwt-token-123";
      setUser(fakeUser);
      setToken(fakeToken);
      localStorage.setItem("token", fakeToken);
      localStorage.setItem("user", JSON.stringify(fakeUser));
    } else {
      throw new Error("Invalid credentials");
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }, []);

  const signup = useCallback(
    async (email: string, password: string, name?: string) => {
      return new Promise<void>((resolve, reject) => {
        setTimeout(() => {
          if (email && password) {
            const fakeUser = {
              id: Date.now().toString(),
              email,
              name: name || email.split("@")[0],
            };
            const fakeToken = "jwt-token-" + Date.now();
            setUser(fakeUser);
            setToken(fakeToken);
            localStorage.setItem("token", fakeToken);
            localStorage.setItem("user", JSON.stringify(fakeUser));
            resolve();
          } else {
            reject(new Error("Email and password required"));
          }
        }, 500);
      });
    },
    [],
  );

  const contextValue: AppContextProps = {
    user,
    token,
    login,
    logout,
    signup,
  };

  return (
    <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>
  );
};


export const useAppContext = () => {
    const context = useContext(AppContext);
    if(!context) {
        throw new Error("useAppContext must be used within an AppProvider")
    }
    return context;
}