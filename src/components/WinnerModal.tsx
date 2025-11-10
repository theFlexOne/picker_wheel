import { cn } from "../helpers";

export default function WinnerModal({
  isOpen,
  closeModal,
  className,
  children,
}: {
  isOpen: boolean;
  closeModal: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      {isOpen && (
        <div
          onClick={closeModal}
          className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={cn(
              "bg-white rounded-xl shadow-xl p-6 w-1/2 min-w-[200px]",
              className
            )}
          >
            {children}
          </div>
        </div>
      )}
    </>
  );
}
