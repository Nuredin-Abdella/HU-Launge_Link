import React from 'react';
import { FaPhone, FaClock, FaMapMarkerAlt, FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import { BsArrowRight } from 'react-icons/bs';

const RestaurantLanding = () => {
  const menuCategories = [
    'Pastas', 'Burgers', 'Soups', 'Salads', 'Sandwich', 
    'Cocktails & Lemonades', 'Confectionery', 'Soft drinks'
  ];

  const menuItems = [
    { name: 'See the menu', price: '7,44 Gel', rating: 5 },
    { name: 'See the menu types', price: '8,99 Gel', rating: 5 },
    { name: 'See the menu', price: '6,50 Gel', rating: 5 },
    { name: 'See the menu', price: '5,99 Gel', rating: 5 },
  ];

  const testimonials = [
    {
      name: 'Ivan Petrov',
      text: 'I liked it all very much. I will come here again with my family. Recommend!',
      rating: 5
    },
    {
      name: 'Maria Ivanova',
      text: 'Amazing food and great service! The atmosphere is wonderful.',
      rating: 5
    },
    {
      name: 'Alex Johnson',
      text: 'Best Georgian food in town. The khachapuri is to die for!',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      {/* Navigation */}
      <nav className="container mx-auto px-4 py-6 flex justify-between items-center">
        <div className="text-2xl font-bold">UPTOWN</div>
        
        <div className="hidden md:flex space-x-8">
          <a href="#" className="hover:text-yellow-400">Home</a>
          <a href="#" className="hover:text-yellow-400">About us</a>
          <a href="#" className="hover:text-yellow-400">Menu</a>
          <a href="#" className="hover:text-yellow-400">Contact us</a>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center space-x-2">
            <FaPhone className="text-yellow-400" />
            <span>(+995) 321 342 19 20</span>
          </div>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-md font-medium transition">
            Request a call
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center">
        <div className="absolute inset-0 bg-black opacity-70"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80')] bg-cover bg-center mix-blend-overlay"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Check out our gourmet Menu:</h1>
            <p className="text-xl text-gray-300 mb-8">Landing Page Georgian Restaurant</p>
            
            <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-8 mb-12">
              <div className="flex items-center space-x-2">
                <FaClock className="text-yellow-400" />
                <span>9:00 - 20:00</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaMapMarkerAlt className="text-yellow-400" />
                <span>P'alilava 14</span>
              </div>
            </div>
            
            <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-3 rounded-md font-medium text-lg flex items-center space-x-2 transition">
              <span>Look menu</span>
              <BsArrowRight className="text-xl" />
            </button>
          </div>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">You may like one of our dishes:</h2>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {menuCategories.map((category, index) => (
              <button 
                key={index}
                className="px-6 py-2 rounded-full border border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black transition"
              >
                {category}
              </button>
            ))}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {menuItems.map((item, index) => (
              <div key={index} className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
                <div className="h-48 bg-gray-700"></div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold">{item.name}</h3>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-yellow-400">★</span>
                      ))}
                    </div>
                  </div>
                  <p className="text-yellow-400 text-lg font-bold">{item.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-800">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">What peoples say about us</h2>
          <p className="text-center text-gray-300 max-w-3xl mx-auto mb-12">
            Come and join us as we endeavor to recreate the magic of such emotions through our cuisine that is so quintessentially - Uptown!
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-900 p-6 rounded-lg relative">
                <div className="absolute -top-4 -left-4 w-8 h-8 bg-yellow-500 rounded-full"></div>
                <div className="absolute -bottom-4 -right-4 w-8 h-8 bg-yellow-500 rounded-full"></div>
                
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-gray-700 mr-4"></div>
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className="text-yellow-400">★</span>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-300">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Contact to us:</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <form className="space-y-6">
                <div>
                  <label className="block text-gray-300 mb-2">Enter your name:</label>
                  <input 
                    type="text" 
                    className="w-full bg-gray-800 border border-gray-700 rounded-md px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    placeholder="Your name"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-300 mb-2">Your phone number:</label>
                  <div className="flex">
                    <div className="bg-gray-700 px-4 py-3 rounded-l-md border border-r-0 border-gray-600 flex items-center">
                      +300
                    </div>
                    <input 
                      type="tel" 
                      className="flex-1 bg-gray-800 border border-gray-700 rounded-r-md px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                      placeholder="Your phone number"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-gray-300 mb-2">Enter message:</label>
                  <textarea 
                    rows="4"
                    className="w-full bg-gray-800 border border-gray-700 rounded-md px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    placeholder="Your message"
                  ></textarea>
                </div>
                
                <div className="flex items-start">
                  <input 
                    type="checkbox" 
                    id="consent" 
                    className="mt-1 mr-2"
                  />
                  <label htmlFor="consent" className="text-gray-300 text-sm">
                    I consent to the processing of my personal data according to the rules.
                  </label>
                </div>
                
                <button 
                  type="submit" 
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-medium py-3 px-6 rounded-md transition"
                >
                  Send
                </button>
              </form>
            </div>
            
            <div className="bg-gray-800 p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-6">Contact us in a convenient way:</h3>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-yellow-500 text-black p-3 rounded-full">
                    <FaPhone className="text-xl" />
                  </div>
                  <div>
                    <p className="text-gray-400">Phone</p>
                    <p className="text-lg">(+995) 321 342 19 20</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="bg-yellow-500 text-black p-3 rounded-full">
                    <FaClock className="text-xl" />
                  </div>
                  <div>
                    <p className="text-gray-400">Schedule</p>
                    <p className="text-lg">9:00 - 20:00</p>
                  </div>
                </div>
                
                <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-medium py-3 px-6 rounded-md transition mt-8">
                  Request a call
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">UPTOWN</h3>
              <p className="text-gray-400">Georgian Restaurant</p>
              <div className="flex space-x-4 mt-4">
                <a href="#" className="text-gray-400 hover:text-yellow-400 transition">
                  <FaFacebook className="text-xl" />
                </a>
                <a href="#" className="text-gray-400 hover:text-yellow-400 transition">
                  <FaInstagram className="text-xl" />
                </a>
                <a href="#" className="text-gray-400 hover:text-yellow-400 transition">
                  <FaTwitter className="text-xl" />
                </a>
                <a href="#" className="text-gray-400 hover:text-yellow-400 transition">
                  <FaYoutube className="text-xl" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">About us</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition">Price</a></li>
                <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition">Menu</a></li>
                <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition">Home</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition">Delivery</a></li>
                <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition">Packaging</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Schedule</h4>
              <ul className="space-y-2">
                <li className="text-gray-400">Mo-Fr, 9:00-18:00</li>
                <li className="text-gray-400">info@uptown.ge</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
            <p>© {new Date().getFullYear()} Uptown Georgian Restaurant. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RestaurantLanding;
