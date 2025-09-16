import Logo from "../../assets/images/Logo-removebg.png";
import { Link } from "react-router-dom";

const LogoSection = () => {
  return (
    <Link to={"/"}>
      <div className="flex items-center">
        <img src={Logo} alt="Logo" className="w-[60px]" />
        <div>
          <div className="text-2xl font-bold text-blue-600">VD_STORE</div>
          <span className="ml-2 text-xm text-gray-500 font-bold">
            Tech for Life
          </span>
        </div>
      </div>
    </Link>
  );
};

export default LogoSection;
