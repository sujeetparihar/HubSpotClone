// src/components/Navbar.jsx
import { Link } from "react-router-dom"
import { useState } from "react"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-white shadow-md">
      <div className="px-1 py-6 flex justify-between items-center">
        <div className="px-50 flex justify-center space-x-5 font-LexendDeca">
          <Link to="/" className="text-xl font-bold text-blue-800">HubClone</Link>
          <Link to="/" className="hover:text-blue-300 text-xl">Products</Link>
          <Link to="/products" className="hover:text-blue-500 text-xl">Solution</Link>
          <Link to="/pricing" className="hover:text-blue-500 text-xl">Pricing</Link>
          <Link to="/pricing" className="hover:text-blue-500 text-xl">Resources</Link>
        </div>
      

        <div className="hidden md:flex space-x-6 pr-70">
            <button type="button" class="text-white bg-gradient-to-r from-red-400 via-red-500 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"><Link to="/login" className="hover:text-blue-500">Get a demo</Link></button>
           <button type="button" class="text-red-700 hover:text-red border border-red-700 hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 dark:border-red-500 dark:text-red-500 dark:hover:text-red dark:hover:bg-red-200 dark:focus:ring-red-900">Get started free</button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2}
            viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round"
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-3 space-y-2">
          <Link to="/" className="block">Home</Link>
          <Link to="/products" className="block">Products</Link>
          <Link to="/pricing" className="block">Pricing</Link>
          <Link to="/blog" className="block">Blog</Link>
          <Link to="/login" className="block">Login</Link>
        </div>
      )}
    </nav>
  )
}

export default Navbar
