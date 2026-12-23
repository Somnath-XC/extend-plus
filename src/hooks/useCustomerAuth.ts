import { useState, useEffect, useCallback } from 'react';

export interface CustomerDetails {
  phone?: string;
  name?: string;
  email?: string;
  pincode?: string;
  state?: string;
  registrations?: number;
  [key: string]: any;
}

interface CustomerAuth {
  isAuthenticated: boolean;
  customerPhone: string | null;
  customerDetails: CustomerDetails | null;
  isLoading: boolean;
  login: (phone: string, details?: CustomerDetails) => void;
  logout: () => void;
  checkAuth: () => boolean;
  syncAuth: () => void;
}

export function useCustomerAuth(): CustomerAuth {
  const getStoredPhone = () => {
    return localStorage.getItem('customerPhone') || sessionStorage.getItem('customerPhone');
  };

  const getStoredAuth = () => {
    return localStorage.getItem('customerAuthenticated') || sessionStorage.getItem('customerAuthenticated');
  };

  const getStoredDetails = (): CustomerDetails | null => {
    try {
      const raw = localStorage.getItem('customerDetails') || sessionStorage.getItem('customerDetails');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  };

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return Boolean(getStoredPhone() && getStoredAuth() === 'true');
  });
  const [customerPhone, setCustomerPhone] = useState<string | null>(() => {
    return getStoredPhone();
  });
  const [customerDetails, setCustomerDetails] = useState<CustomerDetails | null>(() => {
    return getStoredDetails();
  });
  const [isLoading, setIsLoading] = useState(true);

  const syncAuth = useCallback(() => {
    const savedPhone = getStoredPhone();
    const savedAuth = getStoredAuth();
    const savedDetails = getStoredDetails();

    if (savedPhone && savedAuth === 'true') {
      setCustomerPhone(savedPhone);
      setIsAuthenticated(true);
      setCustomerDetails(savedDetails);
    } else {
      setCustomerPhone(null);
      setIsAuthenticated(false);
      setCustomerDetails(null);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    syncAuth();

    const handleAuthChange = (e?: any) => {
      syncAuth();
      if (e?.detail?.user) {
        setCustomerDetails(e.detail.user);
      }
    };

    window.addEventListener('storage', handleAuthChange);
    window.addEventListener('customerAuthChanged', handleAuthChange);

    return () => {
      window.removeEventListener('storage', handleAuthChange);
      window.removeEventListener('customerAuthChanged', handleAuthChange);
    };
  }, [syncAuth]);

  const login = useCallback((phone: string, details?: CustomerDetails) => {
    localStorage.setItem('customerPhone', phone);
    localStorage.setItem('customerAuthenticated', 'true');
    sessionStorage.setItem('customerPhone', phone);
    sessionStorage.setItem('customerAuthenticated', 'true');
    if (details) {
      localStorage.setItem('customerDetails', JSON.stringify(details));
      sessionStorage.setItem('customerDetails', JSON.stringify(details));
      setCustomerDetails(details);
    }
    setCustomerPhone(phone);
    setIsAuthenticated(true);
    window.dispatchEvent(new CustomEvent('customerAuthChanged', { detail: { isAuthenticated: true, phone, user: details } }));
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('customerPhone');
    localStorage.removeItem('customerAuthenticated');
    localStorage.removeItem('customerDetails');
    sessionStorage.removeItem('customerPhone');
    sessionStorage.removeItem('customerAuthenticated');
    sessionStorage.removeItem('customerDetails');
    setCustomerPhone(null);
    setIsAuthenticated(false);
    setCustomerDetails(null);
    window.dispatchEvent(new CustomEvent('customerAuthChanged', { detail: { isAuthenticated: false } }));
  }, []);

  const checkAuth = useCallback(() => {
    const savedPhone = getStoredPhone();
    const savedAuth = getStoredAuth();
    return !!(savedPhone && savedAuth === 'true');
  }, []);

  return {
    isAuthenticated,
    customerPhone,
    customerDetails,
    isLoading,
    login,
    logout,
    checkAuth,
    syncAuth
  };
}
