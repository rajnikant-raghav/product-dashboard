export default function ErrorMessage({
  message = 'Something went wrong.',
  onRetry,
}) {
  return (
    <div
      role="alert"
      aria-live="assertive"
      className="flex flex-col items-center justify-center p-6 border border-red-200 bg-red-50 rounded"
    >
      <p className="text-red-700 text-sm text-center">{message}</p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 px-4 py-2 text-sm font-medium text-white bg-red-600 rounded hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400"
        >
          Retry
        </button>
      )}
    </div>
  );
}
