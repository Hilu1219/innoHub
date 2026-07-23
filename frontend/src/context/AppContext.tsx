'use client';

import React, { createContext, useContext, useState } from 'react';
import { Challenge, INITIAL_CHALLENGES, INITIAL_SOLUTIONS, INITIAL_USERS, Solution, User } from '../data/mockData';

interface AppContextType {
  currentUser: User | null;
  isAuthenticated: boolean;
  login: (usernameOrEmail: string, password?: string) => boolean;
  register: (userData: Omit<User, 'id'>) => void;
  logout: () => void;
  authModalMode: 'login' | 'register' | null;
  setAuthModalMode: (mode: 'login' | 'register' | null) => void;
  challenges: Challenge[];
  solutions: Solution[];
  addChallenge: (challenge: Omit<Challenge, 'id' | 'views' | 'createdAt' | 'isActive'>) => void;
  addSolution: (solution: Omit<Solution, 'id' | 'submittedAt' | 'views' | 'isApproved' | 'ratings'>) => void;
  addRating: (solutionId: string, score: number, feedback: string) => void;
  selectedChallenge: Challenge | null;
  setSelectedChallenge: (challenge: Challenge | null) => void;
  openChallengeModal: (challenge: Challenge, autoSubmit?: boolean) => void;
  isCreateModalOpen: boolean;
  setIsCreateModalOpen: (open: boolean) => void;
  autoSubmitMode: boolean;
  setAutoSubmitMode: (mode: boolean) => void;
  notificationMessage: string | null;
  showNotification: (msg: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState<User | null>(INITIAL_USERS[0]); // Logged in as Startup by default
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register' | null>(null);

  const [challenges, setChallenges] = useState<Challenge[]>(INITIAL_CHALLENGES);
  const [solutions, setSolutions] = useState<Solution[]>(INITIAL_SOLUTIONS);
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [autoSubmitMode, setAutoSubmitMode] = useState<boolean>(false);
  const [notificationMessage, setNotificationMessage] = useState<string | null>(null);

  const isAuthenticated = currentUser !== null;

  const showNotification = (msg: string) => {
    setNotificationMessage(msg);
    setTimeout(() => {
      setNotificationMessage(null);
    }, 4000);
  };

  const login = (usernameOrEmail: string): boolean => {
    const term = usernameOrEmail.toLowerCase().trim();
    const found = users.find(
      (u) => u.username.toLowerCase() === term || u.email.toLowerCase() === term
    );

    if (found) {
      setCurrentUser(found);
      setAuthModalMode(null);
      showNotification(`Welcome back, ${found.username}! Logged in as ${found.role.toUpperCase()}.`);
      return true;
    }

    // Default fallback demo login
    const demoUser: User = {
      id: `u-${Date.now()}`,
      username: usernameOrEmail.split('@')[0] || 'User',
      email: usernameOrEmail.includes('@') ? usernameOrEmail : `${usernameOrEmail}@innohub.mint.gov.et`,
      role: 'innovator',
    };
    setUsers((prev) => [...prev, demoUser]);
    setCurrentUser(demoUser);
    setAuthModalMode(null);
    showNotification(`Logged in successfully as ${demoUser.username}!`);
    return true;
  };

  const register = (userData: Omit<User, 'id'>) => {
    const newUser: User = {
      ...userData,
      id: `u-${Date.now()}`,
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    setAuthModalMode(null);
    showNotification(`Account created! Welcome to InnoHub, ${newUser.username}.`);
  };

  const logout = () => {
    setCurrentUser(null);
    showNotification('Logged out successfully.');
  };

  const openChallengeModal = (challenge: Challenge, autoSubmit: boolean = false) => {
    setSelectedChallenge(challenge);
    setAutoSubmitMode(autoSubmit);
  };

  const addChallenge = (newCh: Omit<Challenge, 'id' | 'views' | 'createdAt' | 'isActive'>) => {
    if (!currentUser) {
      setAuthModalMode('login');
      return;
    }

    const created: Challenge = {
      ...newCh,
      id: `ch-${Date.now()}`,
      views: 1,
      isActive: true,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setChallenges((prev) => [created, ...prev]);
    showNotification(`Published challenge "${created.title}"`);
  };

  const addSolution = (newSol: Omit<Solution, 'id' | 'submittedAt' | 'views' | 'isApproved' | 'ratings'>) => {
    if (!currentUser) {
      setAuthModalMode('login');
      return;
    }

    const created: Solution = {
      ...newSol,
      id: `sol-${Date.now()}`,
      submittedAt: new Date().toISOString().split('T')[0],
      isApproved: false,
      views: 1,
      ratings: [],
    };
    setSolutions((prev) => [created, ...prev]);
    showNotification(`Solution proposal "${created.title}" submitted successfully!`);
  };

  const addRating = (solutionId: string, score: number, feedback: string) => {
    if (!currentUser) {
      setAuthModalMode('login');
      return;
    }

    setSolutions((prev) =>
      prev.map((sol) => {
        if (sol.id === solutionId) {
          const newRating = {
            id: `r-${Date.now()}`,
            mentorName: currentUser.username,
            score,
            feedback,
            createdAt: new Date().toISOString().split('T')[0],
          };
          return {
            ...sol,
            isApproved: score >= 4 ? true : sol.isApproved,
            ratings: [...sol.ratings, newRating],
          };
        }
        return sol;
      })
    );
    showNotification(`Rating & feedback saved for solution.`);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        isAuthenticated,
        login,
        register,
        logout,
        authModalMode,
        setAuthModalMode,
        challenges,
        solutions,
        addChallenge,
        addSolution,
        addRating,
        selectedChallenge,
        setSelectedChallenge,
        openChallengeModal,
        isCreateModalOpen,
        setIsCreateModalOpen,
        autoSubmitMode,
        setAutoSubmitMode,
        notificationMessage,
        showNotification,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
