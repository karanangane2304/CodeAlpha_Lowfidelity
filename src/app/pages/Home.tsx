import { Link } from 'react-router';
import { Search, MapPin } from 'lucide-react';
import { categories } from '../data/mockData';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b-2 border-gray-300 p-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold">Local Service Finder</h1>
          <p className="text-sm text-gray-600">Find trusted service providers near you</p>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="bg-white border-4 border-gray-400 p-8 mb-8">
          <h2 className="text-3xl font-bold mb-4 text-center">
            Find Local Service Providers for Small Tasks
          </h2>
          <p className="text-center text-gray-600 mb-8">
            Connect with trusted electricians, plumbers, and technicians in your area
          </p>

          {/* Search Bar - Low Fidelity Style */}
          <div className="max-w-2xl mx-auto">
            <div className="flex gap-2 mb-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search for services..."
                  className="pl-10 border-2 border-gray-400"
                />
              </div>
              <Button className="bg-blue-500 hover:bg-blue-600 text-white px-6">
                Search
              </Button>
            </div>

            {/* Location */}
            <div className="flex items-center justify-center gap-2 text-gray-600">
              <MapPin className="h-4 w-4" />
              <span className="text-sm">Current Location: Mumbai, Maharashtra</span>
            </div>
          </div>
        </div>

        {/* Service Categories */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-6 text-center">Browse by Category</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/services/${category.id}`}
                className="block"
              >
                <div className="bg-white border-4 border-gray-400 p-6 hover:border-blue-500 transition-colors cursor-pointer">
                  <div className="text-4xl text-center mb-2">{category.icon}</div>
                  <h4 className="text-center font-semibold">{category.name}</h4>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* How It Works - Low Fidelity */}
        <div className="bg-white border-4 border-gray-400 p-8">
          <h3 className="text-xl font-bold mb-6 text-center">How It Works</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="border-2 border-gray-300 p-6">
              <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold">1</span>
              </div>
              <h4 className="font-bold text-center mb-2">Choose Service</h4>
              <p className="text-center text-sm text-gray-600">
                Select the type of service you need from our categories
              </p>
            </div>

            <div className="border-2 border-gray-300 p-6">
              <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold">2</span>
              </div>
              <h4 className="font-bold text-center mb-2">Find Provider</h4>
              <p className="text-center text-sm text-gray-600">
                Browse through verified service providers near you
              </p>
            </div>

            <div className="border-2 border-gray-300 p-6">
              <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold">3</span>
              </div>
              <h4 className="font-bold text-center mb-2">Book & Connect</h4>
              <p className="text-center text-sm text-gray-600">
                Contact the provider and schedule your service
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-200 border-t-2 border-gray-400 mt-12 p-6">
        <div className="max-w-6xl mx-auto text-center text-gray-600">
          <p className="text-sm">© 2026 Local Service Finder - Low Fidelity Prototype</p>
        </div>
      </footer>
    </div>
  );
}
