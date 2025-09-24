// Fix: Create content for Notifications.tsx to display feedback to the user.
import React, { useState, useEffect } from 'react';
import { CheckCircleIcon } from '../constants';

export interface Notification {
  id: number;
  message: string;
  type: 'success' | 'error';
}

interface NotificationsProps {
  notification: Notification | null;
  onClear: () => void;
}

const Notifications: React.FC<NotificationsProps> = ({ notification, onClear }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (notification) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        // Allow time for fade out animation before clearing
        setTimeout(onClear, 300);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [notification, onClear]);

  if (!notification) {
    return null;
  }

  const baseClasses = 'fixed top-5 right-5 w-full max-w-sm p-4 rounded-lg shadow-lg text-white transition-all duration-300 z-50';
  const typeClasses = notification.type === 'success' 
    ? 'bg-green-500/90 backdrop-blur-sm border border-green-400' 
    : 'bg-red-500/90 backdrop-blur-sm border border-red-400';
  const visibilityClasses = isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10';

  return (
    <div className={`${baseClasses} ${typeClasses} ${visibilityClasses}`}>
      <div className="flex items-center">
        {notification.type === 'success' && <CheckCircleIcon className="w-6 h-6 mr-3" />}
        <p className="font-semibold">{notification.message}</p>
        <button onClick={() => setIsVisible(false)} className="ml-auto text-xl font-bold leading-none p-1">&times;</button>
      </div>
    </div>
  );
};

export default Notifications;
