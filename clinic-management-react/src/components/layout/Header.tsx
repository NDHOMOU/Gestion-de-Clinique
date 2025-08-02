import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2 no-underline h-10">
          <svg className="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d="M4.8 2.3A.3.3 0 105 2H4a2 2 0 00-2 2v5a6 6 0 006 6v0a6 6 0 006-6V4a2 2 0 00-2-2h-1a.2.2 0 10.3.3"></path>
            <path d="M8 15v1a6 6 0 006 6v0a6 6 0 006-6v-4"></path>
            <circle cx="20" cy="10" r="2"></circle>
          </svg>
          <span className="text-2xl font-bold text-blue-600">Genie Care</span>
        </Link>
        <Link to="/" className="text-blue-600 hover:text-blue-800 no-underline font-semibold h-10 flex items-center">
          Accueil
        </Link>
      </div>
    </header>
  );
};

export default Header;