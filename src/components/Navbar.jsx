import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md py-4 px-8 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-indigo-600">BidWise</h1>
      <div className="space-x-6">
        <Link to="/" className="text-gray-700 hover:text-indigo-600">Home</Link>
        <Link to="/post-service" className="text-gray-700 hover:text-indigo-600">Post Service</Link>
        <Link to="/bids" className="text-gray-700 hover:text-indigo-600">Bids</Link>
        <Link to="/profile" className="text-gray-700 hover:text-indigo-600">Profile</Link>
      </div>
    </nav>
  );
}
