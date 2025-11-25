interface ToastProps {
  message: string;
  type: 'success' | 'error';
}

export default function Toast({ message, type }: ToastProps) {
  const bg = type === 'success' ? 'bg-green-500' : 'bg-red-500';
  return (
    <div className={`fixed bottom-6 right-6 ${bg} text-white px-6 py-4 rounded-lg shadow-lg z-50 animate-slide-in`}>
      {message}
    </div>
  );
}