
import {
    House,
    Search,
    SquarePlus,
    Bookmark,
    UserRound
} from "lucide-react";

import { Link } from "react-router";

function Navbar() {
    return (
        <nav className="flex flex-col justify-between min-h-screen w-64 p-4 border-r border-[#292039]">

            {/* Logo */}
            <div className="flex items-center gap-3 cursor-default">
                <img
                    src="/logo.png"
                    alt="VibeLoop"
                    className="w-12 h-12 object-contain"
                />
                <h1 className="font-bold text-2xl">
                    VibeLoop
                </h1>
            </div>

            {/* Navigation Links */}
            <div className="flex flex-col gap-4 font-semibold">

                <Link to="/" className="flex items-center gap-4 p-3 rounded-xl hover:bg-[#292039] hover:text-[#B68CFF] transition-colors duration-200">
                    <House size={22} />
                    Home
                </Link>

                <Link to="/search" className="flex items-center gap-4 p-3 rounded-xl hover:bg-[#292039] hover:text-[#B68CFF] transition-colors duration-200">
                    <Search size={22} />
                    Search
                </Link>

                <Link to="/create" className="flex items-center gap-4 p-3 rounded-xl hover:bg-[#292039] hover:text-[#B68CFF] transition-colors duration-200">
                    <SquarePlus size={22} />
                    Create
                </Link>

                <Link to="/bookmarks" className="flex items-center gap-4 p-3 rounded-xl hover:bg-[#292039] hover:text-[#B68CFF] transition-colors duration-200">
                    <Bookmark size={22} />
                    Bookmarks
                </Link>

                <Link to="/profile" className="flex items-center gap-4 p-3 rounded-xl hover:bg-[#292039] hover:text-[#B68CFF] transition-colors duration-200">
                    <UserRound size={22} />
                    Profile
                </Link>

            </div>

            {/* User Profile */}
            <div className="flex items-center gap-3 p-2 rounded-xl cursor-pointer hover:bg-[#292039] transition-colors duration-200">

                <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbJd6ICRq9Km-8lzxGmZlXLFlcXtcG3RpCpGwnO4T2Xw&s=10"
                    alt="User profile"
                    className="w-11 h-11 rounded-full object-cover"
                />

                <div>
                    <h1 className="font-semibold text-sm">
                        Anonymous Name
                    </h1>
                    <p className="text-xs text-gray-400">
                        userid
                    </p>
                </div>

            </div>

        </nav>
    );
}

export default Navbar;
