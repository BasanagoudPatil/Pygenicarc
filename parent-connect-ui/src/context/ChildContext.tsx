import { createContext, useContext, useState, ReactNode } from "react";

export interface Child {
  id: string;
  name: string;
  grade: string;
}

interface ChildContextType {
  selectedChild: Child;
  setSelectedChild: (child: Child) => void;
  children: Child[];
}

const defaultChildren: Child[] = [
  { id: "1", name: "Emma Johnson", grade: "Grade 8" },
  { id: "2", name: "Liam Johnson", grade: "Grade 5" },
  { id: "3", name: "Olivia Johnson", grade: "Grade 2" },
];

const ChildContext = createContext<ChildContextType | undefined>(undefined);

export function ChildProvider({ children }: { children: ReactNode }) {
  const [selectedChild, setSelectedChild] = useState<Child>(defaultChildren[0]);

  return (
    <ChildContext.Provider value={{ selectedChild, setSelectedChild, children: defaultChildren }}>
      {children}
    </ChildContext.Provider>
  );
}

export function useChild() {
  const context = useContext(ChildContext);
  if (context === undefined) {
    throw new Error("useChild must be used within a ChildProvider");
  }
  return context;
}
