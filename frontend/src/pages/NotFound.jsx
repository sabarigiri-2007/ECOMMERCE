import { Link } from 'react-router-dom';
import Button from '../components/Button';
import { Ghost } from 'lucide-react';

function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-20 text-center">
      <Ghost size={80} className="text-gray-300 mb-6" />
      <h1 className="text-6xl font-black text-gray-900 mb-4">404</h1>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Page Not Found</h2>
      <p className="text-gray-500 max-w-md mb-8">
        We couldn't find the page you were looking for. It might have been removed, renamed, or doesn't exist.
      </p>
      <Link to="/">
        <Button variant="primary" size="lg">Return to Home</Button>
      </Link>
    </div>
  );
}

export default NotFound;
