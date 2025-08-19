import { useState } from 'react'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="bg-blue-800 text-white p-4">
      <div className="flex justify-between items-center">
        <div className="font-bold text-xl">Mi App</div>

        <div className="hidden sm:flex gap-6">
          <a className="transform hover:scale-120 transition duration-300" href="#">Inicio</a>
          <a className="transform hover:scale-120 transition duration-300" href="#">Servicios</a>
          <a className="transform hover:scale-120 transition duration-300" href="#">Contacto</a>
        </div>

        <button
          className="sm:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {isOpen && (
        <div className="sm:hidden flex flex-col gap-4 mt-4">
          <a className="transform hover:scale-103 transition duration-300" href="#">Inicio</a>
          <a className="transform hover:scale-103 transition duration-300" href="#">Servicios</a>
          <a className="transform hover:scale-103 transition duration-300" href="#">Contacto</a>
        </div>
      )}
    </div>
  )
}

export default Navbar
