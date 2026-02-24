import { useNavigate, useLocation } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === "/";
  const isReduxTable = location.pathname === "/redux";

  return (
    <header className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          <div className="flex items-center space-x-3">
            {!isHome && (
              <button
                onClick={() => navigate(-1)}
                className="px-3 py-1.5 text-4xl"
              >
                ←
              </button>
            )}

            <h1 className="text-lg sm:text-xl font-semibold text-gray-800">
              React Code Practice
            </h1>
          </div>
          {isReduxTable && <div><p onClick={()=>navigate('/selected-users')} className="px-4 py-2 font-bold pointercursor-pointer border border-gray-500 rounded-full cursor-pointer">Special List of Users</p></div>}

        </div>
      </div>
    </header>
  );
};

export default Header;
