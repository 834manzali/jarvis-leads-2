import { useEffect, useState } from 'react';

interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

const toastMessages: ToastMessage[] = [];
let toastSubscribers: ((messages: ToastMessage[]) => void)[] = [];

export const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
  const id = Date.now().toString();
  const toast = { id, message, type };
  
  toastMessages.push(toast);
  toastSubscribers.forEach(subscriber => subscriber([...toastMessages]));
  
  // Auto remove after 3 seconds
  setTimeout(() => {
    const index = toastMessages.findIndex(t => t.id === id);
    if (index > -1) {
      toastMessages.splice(index, 1);
      toastSubscribers.forEach(subscriber => subscriber([...toastMessages]));
    }
  }, 3000);
};

export function SimpleToaster() {
  const [messages, setMessages] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const subscriber = (newMessages: ToastMessage[]) => {
      setMessages(newMessages);
    };
    
    toastSubscribers.push(subscriber);
    
    return () => {
      const index = toastSubscribers.indexOf(subscriber);
      if (index > -1) {
        toastSubscribers.splice(index, 1);
      }
    };
  }, []);

  if (messages.length === 0) return null;

  return (
    <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 space-y-2">
      {messages.map((message) => (
        <div
          key={message.id}
          className={`px-4 py-2 rounded-lg shadow-lg text-white min-w-64 text-center text-sm ${
            message.type === 'success'
              ? 'bg-green-600'
              : message.type === 'error'
              ? 'bg-red-600'
              : 'bg-blue-600'
          }`}
        >
          {message.message}
        </div>
      ))}
    </div>
  );
}