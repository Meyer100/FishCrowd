import React, { createContext, useContext, useState } from 'react';
import { View } from 'react-native';
import Toast from '../components/global/Toast';

type ToastType = 'success' | 'warning' | 'error';

type ToastContextType = {
  show: (text: string, type: ToastType) => void;
};

const ToastContext = createContext<ToastContextType | null>(null);

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toastVisible, setToastVisible] = useState(false);
  const [toastText, setToastText] = useState('');
  const [toastType, setToastType] = useState<ToastType>('success');

  const show = (text: string, type: ToastType) => {
    setToastText(text);
    setToastType(type);
    setToastVisible(true);
  };

  return (
    <ToastContext.Provider value={{ show }}>
      <View style={{ flex: 1 }}>
        {children}
        {toastVisible && (
          <Toast
            text={toastText}
            type={toastType}
            onClose={() => setToastVisible(false)}
          />
        )}
      </View>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside ToastProvider');
  return ctx;
};
