const NavigationMenu = ({ categories, isMenuOpen, setIsMenuOpen }) => {
  return (
    <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-blue-500  text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="hidden lg:flex items-center justify-around py-3">
          <div className="flex items-center space-x-8">
            {categories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <a
                  key={index}
                  href={category.href}
                  className="flex items-center space-x-2 hover:text-blue-200 transition-colors"
                >
                  <IconComponent size={18} />
                  <span>{category.name}</span>
                </a>
              );
            })}
          </div>

          <div className="flex items-center space-x-6">
            <a href="#" className="hover:text-blue-200 transition-colors">
              Khuyến mãi
            </a>
            <a href="#" className="hover:text-blue-200 transition-colors">
              Tin tức
            </a>
            <a href="#" className="hover:text-blue-200 transition-colors">
              Liên hệ
            </a>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4">
            <div className="space-y-3">
              {categories.map((category, index) => {
                const IconComponent = category.icon;
                return (
                  <a
                    key={index}
                    href={category.href}
                    className="flex items-center space-x-3 py-2 hover:text-blue-200 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <IconComponent size={20} />
                    <span>{category.name}</span>
                  </a>
                );
              })}
              <hr className="border-blue-500 my-3" />
              <a
                href="#"
                className="block py-2 hover:text-blue-200 transition-colors"
              >
                Khuyến mãi
              </a>
              <a
                href="#"
                className="block py-2 hover:text-blue-200 transition-colors"
              >
                Tin tức
              </a>
              <a
                href="#"
                className="block py-2 hover:text-blue-200 transition-colors"
              >
                Liên hệ
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavigationMenu;
