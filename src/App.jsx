import React, { useEffect, useState } from 'react';
import "./App.css";
import logo from "./assets/logo.png";
import lays from "./assets/hero.png";
import card from "./assets/card1.jpg";
import card2 from "./assets/card2.jpg";
import card3 from "./assets/card3.jpg";
import card4 from "./assets/card4.jpg";
import snack from "./assets/snack.jpg";
import person from "./assets/person1.jpg";
import person2 from "./assets/person2.jpg";
import person3 from "./assets/person3.jpg";
export default function LaysWebsite() {
  const [email, setEmail] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach(el => {
      el.classList.add('opacity-0', 'translate-y-10', 'transition-all', 'duration-700');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const products = [
  {
    name: "Cheddar & Sour Cream",
    price: "$44.99",
    rating: 5,
    image: card
  },
  {
    name: "Salt and Vinegar Flavour",
    price: "$63.99",
    rating: 5,
    image: card2
  },
  {
    name: "Family size Classic",
    price: "$24.99",
    rating: 5,
    image: card3
  }
];


  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-red-600 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
    <img src={logo}alt="Logo"className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain"
/>


              <span className="font-bold text-2xl">Lay's</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="hover:text-yellow-300 transition">Home</a>
              <a href="#products" className="hover:text-yellow-300 transition">Products</a>
              <a href="#about" className="hover:text-yellow-300 transition">About</a>
              <a href="#contact" className="hover:text-yellow-300 transition">Contact</a>
              <button className="bg-yellow-400 text-red-600 px-6 py-2 rounded-full font-bold hover:bg-yellow-300 transition">
                Shop Now
              </button>
            </div>

            <button 
              className="md:hidden text-2xl"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-red-700 px-4 pb-4">
            <a href="#home" className="block py-2 hover:text-yellow-300">Home</a>
            <a href="#products" className="block py-2 hover:text-yellow-300">Products</a>
            <a href="#about" className="block py-2 hover:text-yellow-300">About</a>
            <a href="#contact" className="block py-2 hover:text-yellow-300">Contact</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="bg-red-600 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                The Best<br />Snack For You
              </h1>
              <p className="text-lg md:text-xl text-red-100">
                Potato Chips are the most eaten and popular crispy<br />
                snack items. Destined for potato chips.
              </p>
              <button className="bg-yellow-400 text-red-600 px-8 py-3 rounded-full font-bold hover:bg-yellow-300 transition inline-block mt-4">
                Shop Now
              </button>
            </div>
            <div className="relative">
         
                {/* Your product image here */}
                <div className="text-red-600 font-bold text-center">
                  <div className="text-sm mb-2">
     <img src={lays} alt="Lays" className="w-full max-w-md mx-auto"/>      
        </div>
                  
        </div>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center shadow-xl cursor-pointer hover:scale-110 transition">
            <span className="text-red-600 text-2xl">↓</span>
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-12 animate-on-scroll">
            <h2 className="text-3xl md:text-4xl font-bold text-red-600">
              Best sellers.
            </h2>
            <a href="#" className="text-red-600 hover:text-red-700 flex items-center gap-2 font-medium">
              Shop all
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition animate-on-scroll">
             <img
        src={product.image}
        alt={product.name}
        className="w-full h-78 object-contain mb-4"
      />
                <div className="flex gap-1 mb-2">
                  {[...Array(product.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">{product.name}</h3>
                <p className="text-2xl font-bold text-gray-800">{product.price}</p>
              </div>
            ))}

            {/* Create Your Own Card */}
            <div className="bg-red-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition animate-on-scroll">
           
               <img src={card4} />
              
              <h3 className="font-bold text-xl mb-2">Create Your Own:</h3>
              <p className="text-sm mb-4 text-red-100">
                Explore a diverse mix of flavors and create your unique flavor combination.
              </p>
              <button className="bg-yellow-400 text-red-600 px-6 py-2 rounded-full font-bold hover:bg-yellow-300 transition">
                Get Started
              </button>
            </div> 
          </div>
        </div>
      </section>

      {/* Feature Section - Large Image Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="bg-yellow-100 rounded-3xl h-96 flex items-center justify-center animate-on-scroll">
              <img src={snack} />
            </div>
            
            <div className="bg-yellow-900 text-white rounded-3xl p-8 md:p-12 animate-on-scroll">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Not just any<br />chips.
              </h2>
              <div className="w-12 h-1 bg-yellow-400 mb-6"></div>
              <p className="text-yellow-100 mb-8 leading-relaxed">
                Potato Chips are the most eaten and popular crispy snack items. Destined for potato chips, it is made from potato as more and more people love to eat potato. Insce only a few of options like wafers are easily available for snacking, potato chips in every short period.
              </p>
              <button className="bg-yellow-400 text-yellow-900 px-8 py-3 rounded-full font-bold hover:bg-yellow-300 transition">
                Shop now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Taste The Good Stuff Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-12 animate-on-scroll">
            <h2 className="text-3xl md:text-4xl font-bold text-red-600">
              Taste the good stuff.
            </h2>
            <a href="#" className="text-red-600 hover:text-red-700 flex items-center gap-2 font-medium">
              Shop all
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition animate-on-scroll">
              <div className="bg-purple-900 h-76 flex items-center justify-center text-purple-200">
               <img src={person}/>
              </div>
              <div className="bg-gradient-to-br from-purple-900 to-purple-800 p-6 text-white">
                <h3 className="text-2xl font-bold mb-4">Snacking</h3>
                <button className="bg-yellow-400 text-gray-900 px-6 py-2 rounded-full font-bold hover:bg-yellow-300 transition">
                  See Products
                </button>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition animate-on-scroll">
              <div className="bg-red-700 h-76 flex items-center justify-center text-red-200">
                <img src={person2}/>
              </div>
              <div className="bg-gradient-to-br from-red-600 to-red-500 p-6 text-white">
                <h3 className="text-2xl font-bold mb-4">Snacking</h3>
                <button className="bg-yellow-400 text-gray-900 px-6 py-2 rounded-full font-bold hover:bg-yellow-300 transition">
                  See Products
                </button>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition animate-on-scroll">
              <div className="bg-orange-700 h-76 flex items-center justify-center text-orange-200">
               <img src={person3}/>
              </div>
              <div className="bg-gradient-to-br from-orange-600 to-orange-500 p-6 text-white">
                <h3 className="text-2xl font-bold mb-4">Snacking</h3>
                <button className="bg-yellow-400 text-gray-900 px-6 py-2 rounded-full font-bold hover:bg-yellow-300 transition">
                  See Products
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-gradient-to-r from-yellow-900 to-yellow-800 py-12 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="flex items-center gap-6">
              <div className="text-6xl md:text-7xl">🥔</div>
              <h3 className="text-2xl md:text-3xl font-bold text-white">
                Sign up to receive exclusive<br />offers and discounts.
              </h3>
            </div>
            <div>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
                <button className="bg-yellow-400 text-yellow-900 w-12 h-12 rounded-full font-bold text-xl hover:bg-yellow-300 transition flex items-center justify-center">
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-red-600 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-white rounded-full w-10 h-10 flex items-center justify-center">
                  <span className="text-red-600 font-bold text-xl">L</span>
                </div>
                <span className="font-bold text-2xl">Lay's</span>
              </div>
              <p className="text-sm text-red-100">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 text-lg">Company</h4>
              <ul className="space-y-2 text-sm text-red-100">
                <li><a href="#" className="hover:text-white">About us</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Support</a></li>
                <li><a href="#" className="hover:text-white">Press</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 text-lg">Help</h4>
              <ul className="space-y-2 text-sm text-red-100">
                <li><a href="#" className="hover:text-white">Customer Support</a></li>
                <li><a href="#" className="hover:text-white">Delivery Details</a></li>
                <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 text-lg">Resources</h4>
              <ul className="space-y-2 text-sm text-red-100">
                <li><a href="#" className="hover:text-white">Free eBooks</a></li>
                <li><a href="#" className="hover:text-white">Development Tutorial</a></li>
                <li><a href="#" className="hover:text-white">How to - Blog</a></li>
                <li><a href="#" className="hover:text-white">Youtube Playlist</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 text-lg">Download App</h4>
              <div className="space-y-3">
                <div className="bg-black rounded-lg px-4 py-2 cursor-pointer hover:bg-gray-900 transition">
                  <p className="text-xs text-gray-300">Download on the</p>
                  <p className="font-bold">App Store</p>
                </div>
                <div className="bg-black rounded-lg px-4 py-2 cursor-pointer hover:bg-gray-900 transition">
                  <p className="text-xs text-gray-300">GET IT ON</p>
                  <p className="font-bold">Google Play</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-red-500 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-red-100">© 2024 Lay's. All rights reserved.</p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-yellow-400 transition">
                  <span className="text-red-600 font-bold">f</span>
                </a>
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-yellow-400 transition">
                  <span className="text-red-600 font-bold">t</span>
                </a>
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-yellow-400 transition">
                  <span className="text-red-600 font-bold">in</span>
                </a>
                <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-yellow-400 transition">
                  <span className="text-red-600 font-bold">ig</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}