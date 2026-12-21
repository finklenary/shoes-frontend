import logo from "../../assets/image/logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
function Navbar() {
    return (
        <header className="flex justify-between items-center w-full h-[80px] bg-gray-900 px-[100px]">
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
            <div className="flex items-center gap-5.5">
                <button className=" text-white">
                    <FontAwesomeIcon icon={faCartShopping} />
                </button>
                <div className="flex items-center gap-1.5">
                    <button className="w-[40px] h-[40px] rounded-[50%] bg-purple-500 text-white text-2xl font-bold flex items-center justify-center">
                        D
                    </button>
                </div>
            </div>
        </header>
    );
}
export default Navbar;