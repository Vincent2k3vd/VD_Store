import { useState } from "react";
import { useSelector } from "react-redux";
import TopBar from "../header/TopBar";
import LogoSection from "../header/LogoSection";
import SearchBar from "../header/SearchBar";
import RightActions from "../header/RightActions";
import NavigationMenu from "../header/NavigationMenu";
import PromoBanner from "../header/PromoBanner";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const user = useSelector((state) => state.auth.user);
  const cartCount = useSelector((state) => state.cart?.items?.length || 0);

  return (
    <div className="sticky top-0 z-50 w-full">
      <TopBar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white sticky top-0 z-50">
        <div className="flex items-center justify-between py-4">
          <LogoSection />
          <SearchBar />
          <RightActions
            cartCount={cartCount}
            isMenuOpen={isMenuOpen}
            setIsMenuOpen={setIsMenuOpen}
            user={user}
          />
        </div>
      </div>
    </div>
  );
};

export default Header;
