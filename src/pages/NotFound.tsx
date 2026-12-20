import { Link } from "react-router-dom";
import { Home, ArrowRight, Package } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-[65vh] px-6 py-16 bg-white">
      <div className="max-w-lg w-full text-center space-y-5">
        <div className="text-7xl md:text-8xl font-display font-bold text-navy-800 tracking-tighter">
          4<span className="text-brand-blue">0</span>4
        </div>
        <h1 className="text-2xl md:text-3xl font-display font-bold text-navy-800">
          Page Not Found
        </h1>
        <p className="text-sm md:text-base text-slate-600">
          The page you requested could not be found. Explore our enterprise product suite or return home.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="px-5 py-2.5 rounded-lg bg-navy-800 hover:bg-navy-700 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
          >
            <Home className="w-4 h-4" /> Home
          </Link>
          <Link
            to="/products"
            className="px-5 py-2.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-navy-800 text-sm font-semibold inline-flex items-center gap-2 transition-colors"
          >
            <Package className="w-4 h-4" /> Products
          </Link>
          <Link
            to="/request-demo"
            className="px-5 py-2.5 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
          >
            Schedule a Demo <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
