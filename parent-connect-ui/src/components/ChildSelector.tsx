import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { useChild } from "../context/ChildContext";

export default function ChildSelector() {
  const { selectedChild, setSelectedChild, children } = useChild();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-accent hover:bg-accent/80 border border-border transition-colors min-w-[160px]"
        aria-label="Select child"
      >
        <div className="flex-1 text-left">
          <span className="text-sm font-medium text-foreground block truncate">
            {selectedChild.name}
          </span>
          <span className="text-xs text-[#1E88E5]">
            {selectedChild.grade}
          </span>
        </div>
        <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full mt-1 right-0 w-full min-w-[200px] bg-card border border-border rounded-lg shadow-lg py-1 z-50 animate-fade-in">
          {children.map((child) => (
            <button
              key={child.id}
              onClick={() => {
                setSelectedChild(child);
                setIsOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 hover:bg-accent transition-colors ${
                selectedChild.id === child.id ? 'bg-primary/10' : ''
              }`}
            >
              <span className="text-sm font-medium text-foreground block">
                {child.name}
              </span>
              <span className="text-xs text-[#1E88E5]">
                {child.grade}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
