import logo from "../../assets/image/logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
function Navbar() {
    return (
        <header className="flex justify-between items-center w-full h-[80px] bg-gray-900">
            <div className="flex items-center gap-1">
                <img src={logo} alt="logo" className="w-[60px] h-auto" />
                <h1 className="text-2xl text-white font-bold">HAMON<span className="text-red-600">i</span></h1>
            </div>
            <div className="flex items-center gap-[50px] text-2xl text-gray-400">
                <a href="http://">Home</a>
                <a href="http://">About</a>
                <a href="http://">Product</a>
                <a href="http://">Review</a>
            </div>
            <div className="flex">
                <button className="w-[50px] h-[50px] rounded-[50%] bg-purple-500 text-white">
                    <FontAwesomeIcon icon={faCartShopping} />
                </button>
            </div>
        </header>
    );
}
export default Navbar;