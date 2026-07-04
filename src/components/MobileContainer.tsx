import { ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

export function MobileContainer({ children }: Props) {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center w-full">
      <div className="w-full max-w-[430px] bg-background min-h-screen relative shadow-2xl overflow-hidden flex flex-col">
        {children}
      </div>
    </div>
  );
}
