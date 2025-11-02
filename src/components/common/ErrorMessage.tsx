interface ErrorMessageProps {
  message: string;
  title?: string;
}

export const ErrorMessage = ({ message, title = 'Error' }: ErrorMessageProps) => {
  return (
    <div className="mt-8 flex justify-center">
      <div className="w-full max-w-2xl rounded-lg border border-error-200 bg-error-50 p-4 dark:border-error-800 dark:bg-error-500/10">
        <div className="flex items-start gap-3">
          <svg
            className="h-5 w-5 flex-shrink-0 text-error-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-error-700 dark:text-error-400">
              {title}
            </h3>
            <p className="mt-1 text-sm text-error-600 dark:text-error-400/80">
              {message}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
