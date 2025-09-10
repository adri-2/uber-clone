import React from "react";
import {
  SignInButton,
  SignUpButton,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import Image from "next/image";

function Header() {
  const headerMenu = [
    { id: 1, name: "Box", icon: "/box.png" },
    { id: 2, name: "taxi", icon: "/taxi.png" },
  ];
  return (
    <header className="flex justify-between items-center p-4 gap-4 h-16 border-b border-2 shadow border-gray-200 bg-white">
      <Image
        src="/Uber_logo_2018.svg"
        width={70}
        height={70}
        alt="Uber Logo"
        className="bg-white p-2 object-center"
        priority
      />
      <nav className="flex gap-6">
        {headerMenu.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-2 px-3 py-1 rounded text-white bg-[#6c47ff] hover:bg-[#2f05d6] cursor-pointer transition"
          >
            <Image src={item.icon} alt={item.name} width={30} height={30} />
            <span className=" font-medium capitalize">{item.name}</span>
          </div>
        ))}
      </nav>
      <div className="flex gap-2 items-center">
        <SignedOut>
          <SignInButton>
            <button className="bg-[#6c47ff] hover:bg-[#2f05d6] text-white rounded font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 transition-colors">
              Sign In
            </button>
          </SignInButton>
          <SignUpButton>
            <button className="bg-[#6c47ff] hover:bg-[#2f05d6] text-white rounded font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 transition-colors">
              Sign Up
            </button>
          </SignUpButton>
        </SignedOut>
        <UserButton />
      </div>
    </header>
  );
}

export default Header;
