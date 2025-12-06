import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="block">
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-4 hover:shadow-lg transition h-full">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-52 object-cover mb-4 rounded"
        />
        <h3 className="text-gray-700 dark:text-gray-200 font-semibold">{product.name}</h3>
        <p className="text-pink-600 dark:text-pink-400 font-bold mt-1">₹{product.price}</p>
      </div>
    </Link>
  );
}
