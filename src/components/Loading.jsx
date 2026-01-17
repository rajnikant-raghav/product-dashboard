export default function Loading({ text = 'Loading...' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center py-10"
    >
      {/* Spinner */}
      <div
        className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600"
        aria-hidden="true"
      />

      {/* Text */}
      <p className="mt-3 text-sm text-gray-600">{text}</p>
    </div>
  );
}