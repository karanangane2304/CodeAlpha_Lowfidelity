import { Link, useParams } from 'react-router';
import { ArrowLeft, Star, MapPin, Clock, Phone } from 'lucide-react';
import { serviceProviders, categories } from '../data/mockData';
import { Button } from '../components/ui/button';

export default function ServiceList() {
  const { category } = useParams();
  
  const categoryInfo = categories.find((c) => c.id === category);
  const providers = serviceProviders.filter((p) => p.category === category);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b-2 border-gray-300 p-4">
        <div className="max-w-6xl mx-auto">
          <Link to="/" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <h1 className="text-2xl font-bold">Local Service Finder</h1>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Category Header */}
        <div className="bg-white border-4 border-gray-400 p-6 mb-6">
          <div className="flex items-center gap-4">
            <span className="text-5xl">{categoryInfo?.icon}</span>
            <div>
              <h2 className="text-2xl font-bold">{categoryInfo?.name}s Near You</h2>
              <p className="text-gray-600">{providers.length} providers available</p>
            </div>
          </div>
        </div>

        {/* Filters - Low Fidelity */}
        <div className="bg-white border-2 border-gray-300 p-4 mb-6">
          <div className="flex gap-4 items-center">
            <span className="font-semibold">Filters:</span>
            <div className="flex gap-2 flex-wrap">
              <div className="border-2 border-gray-400 px-4 py-2 text-sm">
                Distance
              </div>
              <div className="border-2 border-gray-400 px-4 py-2 text-sm">
                Rating
              </div>
              <div className="border-2 border-gray-400 px-4 py-2 text-sm">
                Availability
              </div>
              <div className="border-2 border-gray-400 px-4 py-2 text-sm">
                Price Range
              </div>
            </div>
          </div>
        </div>

        {/* Provider List */}
        <div className="space-y-4">
          {providers.map((provider) => (
            <Link
              key={provider.id}
              to={`/provider/${provider.id}`}
              className="block"
            >
              <div className="bg-white border-4 border-gray-400 p-6 hover:border-blue-500 transition-colors">
                <div className="flex gap-6">
                  {/* Profile Image Placeholder */}
                  <div className="w-24 h-24 bg-gray-300 border-2 border-gray-400 flex-shrink-0 flex items-center justify-center">
                    <span className="text-3xl">👤</span>
                  </div>

                  {/* Provider Info */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-xl font-bold">{provider.name}</h3>
                        <p className="text-sm text-gray-600">{categoryInfo?.name}</p>
                      </div>
                      <div className="border-2 border-gray-400 px-3 py-1">
                        <span className="font-bold">{provider.hourlyRate}</span>
                      </div>
                    </div>

                    <div className="flex gap-4 mb-3 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{provider.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4 text-gray-600" />
                        <span>{provider.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4 text-gray-600" />
                        <span>{provider.availability}</span>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 mb-3">
                      Experience: {provider.experience}
                    </p>

                    <div className="flex gap-2">
                      <Button className="bg-blue-500 hover:bg-blue-600 text-white">
                        View Details
                      </Button>
                      <Button variant="outline" className="border-2 border-gray-400">
                        <Phone className="h-4 w-4 mr-2" />
                        Contact
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
