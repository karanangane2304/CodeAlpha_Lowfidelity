import { Link, useParams, useNavigate } from 'react-router';
import { ArrowLeft, Star, MapPin, Clock, Phone, Calendar, Award } from 'lucide-react';
import { serviceProviders, categories } from '../data/mockData';
import { Button } from '../components/ui/button';

export default function ProviderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const provider = serviceProviders.find((p) => p.id === id);
  const categoryInfo = categories.find((c) => c.id === provider?.category);

  if (!provider) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Provider Not Found</h2>
          <Button onClick={() => navigate('/')}>Go Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b-2 border-gray-300 p-4">
        <div className="max-w-6xl mx-auto">
          <button 
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
          <h1 className="text-2xl font-bold">Local Service Finder</h1>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Provider Profile */}
            <div className="bg-white border-4 border-gray-400 p-6">
              <div className="flex gap-6 mb-6">
                {/* Profile Image Placeholder */}
                <div className="w-32 h-32 bg-gray-300 border-2 border-gray-400 flex-shrink-0 flex items-center justify-center">
                  <span className="text-5xl">👤</span>
                </div>

                {/* Basic Info */}
                <div className="flex-1">
                  <h2 className="text-3xl font-bold mb-2">{provider.name}</h2>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-2xl">{categoryInfo?.icon}</span>
                    <span className="text-lg text-gray-600">{categoryInfo?.name}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span className="text-xl font-bold">{provider.rating}</span>
                    <span className="text-gray-600">(45 reviews)</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Award className="h-4 w-4" />
                    <span>{provider.experience} of experience</span>
                  </div>
                </div>
              </div>

              {/* Quick Info */}
              <div className="border-t-2 border-gray-300 pt-4 grid md:grid-cols-3 gap-4">
                <div className="border-2 border-gray-300 p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="h-4 w-4 text-gray-600" />
                    <span className="text-sm font-semibold">Location</span>
                  </div>
                  <p className="text-sm">{provider.location}</p>
                </div>
                <div className="border-2 border-gray-300 p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="h-4 w-4 text-gray-600" />
                    <span className="text-sm font-semibold">Availability</span>
                  </div>
                  <p className="text-sm">{provider.availability}</p>
                </div>
                <div className="border-2 border-gray-300 p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Phone className="h-4 w-4 text-gray-600" />
                    <span className="text-sm font-semibold">Contact</span>
                  </div>
                  <p className="text-sm">{provider.phone}</p>
                </div>
              </div>
            </div>

            {/* About */}
            <div className="bg-white border-4 border-gray-400 p-6">
              <h3 className="text-xl font-bold mb-4">About</h3>
              <p className="text-gray-700">{provider.description}</p>
            </div>

            {/* Services Offered */}
            <div className="bg-white border-4 border-gray-400 p-6">
              <h3 className="text-xl font-bold mb-4">Services Offered</h3>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="border-2 border-gray-300 p-3">
                  <span className="text-sm">✓ Home Repairs</span>
                </div>
                <div className="border-2 border-gray-300 p-3">
                  <span className="text-sm">✓ Installation</span>
                </div>
                <div className="border-2 border-gray-300 p-3">
                  <span className="text-sm">✓ Maintenance</span>
                </div>
                <div className="border-2 border-gray-300 p-3">
                  <span className="text-sm">✓ Emergency Service</span>
                </div>
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white border-4 border-gray-400 p-6">
              <h3 className="text-xl font-bold mb-4">Customer Reviews</h3>
              <div className="space-y-4">
                {[1, 2, 3].map((review) => (
                  <div key={review} className="border-2 border-gray-300 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                      <div>
                        <p className="font-semibold">Customer {review}</p>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">
                      Great service! Very professional and completed the work on time.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Booking Card */}
            <div className="bg-white border-4 border-gray-400 p-6 sticky top-4">
              <div className="border-2 border-gray-400 p-4 mb-4">
                <p className="text-sm text-gray-600 mb-1">Hourly Rate</p>
                <p className="text-3xl font-bold">{provider.hourlyRate}</p>
              </div>

              <div className="space-y-3 mb-6">
                <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                  <Phone className="h-4 w-4 mr-2" />
                  Call Now
                </Button>
                <Button className="w-full border-2 border-gray-400" variant="outline">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Service
                </Button>
              </div>

              {/* Additional Info */}
              <div className="border-t-2 border-gray-300 pt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Response Time:</span>
                  <span className="font-semibold">Within 2 hours</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Completed Jobs:</span>
                  <span className="font-semibold">150+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Verified:</span>
                  <span className="font-semibold text-green-600">✓ Yes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
