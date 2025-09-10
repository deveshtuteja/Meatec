import React, { createContext, useReducer, useContext, ReactNode } from 'react';
import type { AppState, Action } from '../types/index';

const initialState: AppState = {
  auth: {
    user: null,
    isAuthenticated: false
  },
  tasks: {
    tasks: [],
    loading: false,
    error: null
  },
  darkMode: localStorage.getItem('darkMode') === 'true'
};

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'AUTH_LOGIN':
      return {
        ...state,
        auth: {
          user: action.payload,
          isAuthenticated: true
        }
      };
    case 'AUTH_LOGOUT':
      return {
        ...state,
        auth: {
          user: null,
          isAuthenticated: false
        }
      };
    case 'TASKS_LOADING':
      return {
        ...state,
        tasks: { ...state.tasks, loading: true, error: null }
      };
    case 'TASKS_SUCCESS':
      return {
        ...state,
        tasks: { tasks: action.payload, loading: false, error: null }
      };
    case 'TASKS_ERROR':
      return {
        ...state,
        tasks: { ...state.tasks, loading: false, error: action.payload }
      };
    case 'TASK_ADD':
      return {
        ...state,
        tasks: {
          ...state.tasks,
          tasks: [...state.tasks.tasks, action.payload]
        }
      };
    case 'TASK_UPDATE':
      return {
        ...state,
        tasks: {
          ...state.tasks,
          tasks: state.tasks.tasks.map(t => 
            t.id === action.payload.id ? action.payload : t
          )
        }
      };
    case 'TASK_DELETE':
      return {
        ...state,
        tasks: {
          ...state.tasks,
          tasks: state.tasks.tasks.filter(t => t.id !== action.payload)
        }
      };
    case 'TOGGLE_DARK_MODE':
      return {
        ...state,
        darkMode: !state.darkMode
      };
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<Action>;
}

const AppContext = createContext<AppContextType | null>(null);

interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextType {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}