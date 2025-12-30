import React, {createContext, useContext, useEffect, useState} from 'react';
import {supabase} from '../lib/supabase';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

// Demo mode flag - set to true to bypass Supabase for UI testing
const DEMO_MODE = true; // Change to false when you have Supabase configured

export const AuthProvider = ({children}) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState(null);

  useEffect(() => {
    if (DEMO_MODE) {
      // In demo mode, skip Supabase and just set loading to false
      setLoading(false);
      return;
    }

    // Get initial session
    supabase.auth.getSession().then(({data: {session}}) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for auth changes
    const {
      data: {subscription},
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (email, password, userData) => {
    if (DEMO_MODE) {
      // Demo mode: Create a mock user
      const mockUser = {
        id: 'demo-user-' + Date.now(),
        email: email,
        user_metadata: {
          name: userData?.name || 'Demo User',
          role: userData?.role || 'user',
        },
      };
      setUser(mockUser);
      setSession({user: mockUser});
      return {data: {user: mockUser, session: {user: mockUser}}, error: null};
    }

    const {data, error} = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: userData,
      },
    });
    return {data, error};
  };

  const signIn = async (email, password) => {
    if (DEMO_MODE) {
      // Demo mode: Allow any email/password to login
      const mockUser = {
        id: 'demo-user',
        email: email || 'demo@assistlink.com',
        user_metadata: {
          name: email.split('@')[0] || 'Demo User',
          role: 'user',
        },
      };
      setUser(mockUser);
      setSession({user: mockUser});
      return {data: {user: mockUser, session: {user: mockUser}}, error: null};
    }

    const {data, error} = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return {data, error};
  };

  const signOut = async () => {
    if (DEMO_MODE) {
      // Demo mode: Just clear the user
      setUser(null);
      setSession(null);
      return {error: null};
    }
    const {error} = await supabase.auth.signOut();
    if (!error) {
      setUser(null);
      setSession(null);
    }
    return {error};
  };

  const updateProfile = async updates => {
    const {data, error} = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', user.id)
      .select()
      .single();
    return {data, error};
  };

  const value = {
    user,
    session,
    loading,
    signUp,
    signIn,
    signOut,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
