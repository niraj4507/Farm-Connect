export default function NotFound() {
  return (
    <div className="container-app flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-display text-7xl font-bold text-primary-200">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold text-primary-900">This page wandered off the farm</h1>
      <p className="mt-2 max-w-md text-gray-500">
        The page you're looking for doesn't exist or may have been moved.
      </p>
      <a href="/" className="btn-primary mt-6">Back to home</a>
    </div>
  );
}
