import { createContext, useContext, useMemo, useState } from 'react';

type User = {
  firstName: string;
  lastName: string;
  email: string;
};

type SignupContextType = {
  user: User;
  setUser: React.Dispatch<React.SetStateAction<User>>;
};

const defaultUser: User = { firstName: '', lastName: '', email: '' };

const SignupContext = createContext<SignupContextType | undefined>(undefined);

type SignupContextProviderProps = {
  children: React.ReactNode;
};

export const SignupContextProvider = ({
  children,
}: SignupContextProviderProps) => {
  const [userState, setUserState] = useState<User>(defaultUser);
  const value = useMemo(
    () => ({
      user: userState,
      setUser: setUserState,
    }),
    [userState],
  );
  return (
    <SignupContext.Provider value={value}>{children}</SignupContext.Provider>
  );
};

export const useSignupContext = (): SignupContextType => {
  const context = useContext(SignupContext);
  if (!context) {
    throw new Error('useSignupContext must be used within a SignupProvider');
  }
  return context;
};
