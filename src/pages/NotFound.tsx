import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="space-y-3">
      <h2 className="text-2xl font-semibold">Page not found</h2>
      <Link className="text-sm text-indigo-400 hover:text-indigo-300" to="/">
        Go back home
      </Link>
    </div>
  );
};

export default NotFound;
