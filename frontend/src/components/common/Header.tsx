// src/components/Header.tsx

interface HeaderProps {
  onAddFoodClick: () => void;
}

const Header = ({ onAddFoodClick }: HeaderProps) => {
  return (
    <header className="bg-white shadow-md">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-0">
          <img src="../public/logo.png" width={130} />
        </div>
        <button
          onClick={onAddFoodClick}
          className="bg-amber-500 text-white h-8 font-bold px-4 rounded-md hover:bg-amber-600 transition-colors duration-300"
        >
          Add Meal
        </button>
      </nav>
    </header>
  );
};

export default Header;
