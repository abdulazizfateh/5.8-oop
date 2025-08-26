import React from 'react'
// Image
import i1 from "./assets/i-1.png"
import { HiOutlineMenu, HiOutlinePlay, HiOutlineSearch, HiOutlineUser } from 'react-icons/hi';
import { WiDaySunny } from 'react-icons/wi';

const App = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12">
            <div className="flex items-center space-x-6">
              <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
                <HiOutlineMenu className="w-5 h-5" />
                <span className="text-sm font-medium">Sections</span>
              </button>

              <div className="relative">
                <HiOutlineSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search"
                  className="pl-10 pr-4 py-1.5 w-64 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-gray-800 text-white px-3 py-1.5 rounded text-sm">
                <img src={i1} alt="Subscription" className="w-6 h-6" />
                <div>
                  <div className="font-semibold">Subscribe Now</div>
                  <div className="text-xs text-gray-300">3 month for $19</div>
                </div>
              </div>
              <button className="flex items-center space-x-1 text-gray-600 hover:text-gray-900">
                <HiOutlineUser className="w-4 h-4" />
                <span className="text-sm">Sign In</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="text-sm text-gray-600">Boston and New York Bear Brunt</div>

            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900">Universal</h1>
            </div>

            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <span>Monday, January 1, 2018</span>
              <div className="flex items-center space-x-1">
                <WiDaySunny className="w-5 h-5" />
                <span>+ 23°C</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <nav className="bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12">
            <div className="flex space-x-8">
              {[
                "NEWS",
                "OPINION",
                "SCIENCE",
                "LIFE",
                "TRAVEL",
                "MONEYS",
                "ART & DESIGN",
                "SPORTS",
                "PEOPLE",
                "HEALTH",
                "EDUCATION",
              ].map((item) => (
                <a key={item} href="#" className="text-sm font-medium hover:text-gray-300 transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <main className="bg-gray-800 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Hero Article */}
            <div className="lg:col-span-3">
              <div className="relative rounded-lg h-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                  alt="Southeast England landscape with white cliffs"
                  className="w-full h-full object-cover"
                />

                {/* Article Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    {/* Author Info */}
                    <div className="flex items-center space-x-3 mb-4">
                      <img
                        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                        alt="Benjamin Turner"
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <div className="text-white font-medium">By Benjamin Turner</div>
                        <div className="text-gray-300 text-sm">Traveler</div>
                      </div>
                    </div>

                    {/* Category Tag */}
                    <div className="mb-4">
                      <span className="inline-block bg-blue-600 text-white px-3 py-1 rounded text-sm font-medium">
                        DESTINATIONS
                      </span>
                    </div>

                    {/* Article Title */}
                    <h2 className="text-4xl font-bold text-white mb-6 leading-tight">
                      In Southeast England, White
                      <br />
                      Cliffs and Fish
                    </h2>

                    {/* Action Buttons */}
                    <div className="flex items-center space-x-4">
                      <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full">
                        Read more →
                      </button>

                      <button className="flex items-center space-x-2 text-white hover:text-gray-300">
                        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                          <HiOutlinePlay className="w-5 h-5 ml-0.5" />
                        </div>
                        <div>
                          <div className="text-sm">The chalk cliff of Beachy Head</div>
                          <div className="text-xs text-gray-300">6:05</div>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-6">RECOMMENDED FOR YOU</h3>

                <div className="space-y-6">
                  {/* Food Section */}
                  <div>
                    <h4 className="text-blue-600 text-sm font-semibold mb-2">FOOD</h4>
                    <a href="#" className="block text-gray-900 hover:text-blue-600 transition-colors">
                      <p className="text-sm leading-relaxed">For Chicken-Fried Steak, Too Much Is Just Enough ▶</p>
                    </a>
                  </div>

                  {/* Cars Section */}
                  <div>
                    <h4 className="text-blue-600 text-sm font-semibold mb-2">CARS</h4>
                    <a href="#" className="block text-gray-900 hover:text-blue-600 transition-colors">
                      <p className="text-sm leading-relaxed">Storm Has Car Dealers Doing Swift Business</p>
                    </a>
                  </div>

                  {/* Movies Section */}
                  <div>
                    <h4 className="text-blue-600 text-sm font-semibold mb-2">MOVIES</h4>
                    <a href="#" className="block text-gray-900 hover:text-blue-600 transition-colors">
                      <p className="text-sm leading-relaxed">
                        War Is Hell? In New Military Dramas, It's One-Dimensional
                      </p>
                    </a>
                  </div>

                  {/* NFL Section */}
                  <div>
                    <h4 className="text-blue-600 text-sm font-semibold mb-2">NFL</h4>
                    <a href="#" className="block text-gray-900 hover:text-blue-600 transition-colors">
                      <p className="text-sm leading-relaxed">11 surprising stat rankings for active NFL players ▶</p>
                    </a>
                  </div>

                  {/* Tech Reviews Section */}
                  <div>
                    <h4 className="text-blue-600 text-sm font-semibold mb-2">TECH REVIEWS</h4>
                    <a href="#" className="block text-gray-900 hover:text-blue-600 transition-colors">
                      <p className="text-sm leading-relaxed">The bookcases you can buy online and assemble yourself</p>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default React.memo(App);