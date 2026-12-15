'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';

export interface ChatUIContextValue {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const ChatUIContext = createContext<ChatUIContextValue | null>(null);

export function ChatUIProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <ChatUIContext.Provider value={{ isOpen, setIsOpen }}>
      {children}
    </ChatUIContext.Provider>
  );
}

export function useChatUI(): ChatUIContextValue {
  const ctx = useContext(ChatUIContext);
  if (!ctx) throw new Error('useChatUI must be used within a ChatUIProvider');
  return ctx;
}
