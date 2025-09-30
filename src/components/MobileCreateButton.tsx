import { Button } from './ui/button';
import { Plus } from 'lucide-react';

interface MobileCreateButtonProps {
  onClick: () => void;
  text: string;
  className?: string;
}

export function MobileCreateButton({ onClick, text, className = '' }: MobileCreateButtonProps) {
  return (
    <Button 
      onClick={onClick}
      className={`
        gap-2 whitespace-nowrap h-10 sm:h-11
        bg-[#ff6b35] hover:bg-[#ff5722] text-white
        px-4 sm:px-6 text-sm sm:text-base
        transition-all duration-200 
        active:scale-95 hover:shadow-lg
        ${className}
      `}
    >
      <Plus className="w-4 h-4" />
      <span className="hidden xs:inline">{text}</span>
      <span className="xs:hidden">+</span>
    </Button>
  );
}