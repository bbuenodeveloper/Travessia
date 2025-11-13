"use client";

import { useState } from "react";
import LoginModal from "./componentes/LoginModal";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  return (
    <div className="">
      <nav className="flex justify-center mt-4">
        <button
          onClick={toggleModal}
          className=" bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700 rounded-md border"
        >
          Login
        </button>
      </nav>
      <LoginModal isOpen={isModalOpen} onClose={toggleModal} />
    </div>
  );
}
