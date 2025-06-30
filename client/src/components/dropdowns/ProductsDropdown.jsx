import { Link } from "react-router-dom";

const ProductsDropdown = () => {
  return (
    <div className="absolute top-full mt-2 w-[90vw] left-1/2 transform -translate-x-1/2 bg-white border rounded-md shadow-2xl z-50 p-4 md:p-6 space-y-6 text-sm h-[80vh]">
    
      {/* Top Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        
        {/* Left: Title & Description */}
        <div className="max-w-full md:max-w-md">
          <h2 className="text-lg font-semibold text-gray-800">The HubSpot Customer Platform</h2>
          <p className="text-gray-600 mt-1">
            All of HubSpot's marketing, sales, and customer service software on one AI-powered platform.
          </p>
        </div>

        {/* Right: Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Link to="/get-started">
            <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition w-full sm:w-auto">
              Get Started
            </button>
          </Link>
          <Link to="/contact-sales">
            <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-100 transition w-full sm:w-auto">
              Contact Sales
            </button>
          </Link>
        </div>
      </div>

      {/* Middle Section – 4 Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="bg-gray-50 hover:bg-gray-100 p-4 rounded shadow-sm transition"
          >
            <h3 className="font-medium text-gray-800">Product {item}</h3>
            <p className="text-gray-600 mt-1 text-xs">
              Short description of Product {item}. Useful for users to quickly understand the benefit.
            </p>
            <Link
              to={`/product${item}`}
              className="text-blue-600 text-xs hover:underline mt-2 inline-block"
            >
              Learn More →
            </Link>
          </div>
        ))}
      </div>

      {/* Bottom Section – 3 Feature Blocks */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 p-4 rounded shadow hover:shadow-md transition">
          <h4 className="font-semibold text-blue-800">AI Features</h4>
          <p className="text-gray-700 text-sm mt-1">
            Smart automation and insights powered by AI to drive performance.
          </p>
        </div>
        <div className="bg-green-50 p-4 rounded shadow hover:shadow-md transition">
          <h4 className="font-semibold text-green-800">Marketing Tools</h4>
          <p className="text-gray-700 text-sm mt-1">
            All-in-one tools to connect, convert, and retain your customers.
          </p>
        </div>
        <div className="bg-yellow-50 p-4 rounded shadow hover:shadow-md transition">
          <h4 className="font-semibold text-yellow-800">Analytics</h4>
          <p className="text-gray-700 text-sm mt-1">
            Get real-time reports and dashboards to make smarter decisions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductsDropdown;
