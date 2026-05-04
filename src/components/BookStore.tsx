import React, { useState } from 'react';
import { Search, ShoppingCart, BookOpen, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { BOOKS } from '../data/books';

export default function BookStore() {
  const [searchTerm, setSearchTerm] = useState('');
  const [addedItems, setAddedItems] = useState<Record<number, boolean>>({});

  const handleAddToCart = (id: number) => {
    setAddedItems(prev => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setAddedItems(prev => ({ ...prev, [id]: false }));
    }, 2000);
  };

  const filteredBooks = BOOKS.filter(book => 
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="bookstore" className="py-20 bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#75C1E5] font-semibold tracking-wide uppercase mb-2"
          >
            Book Store
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl"
          >
            Classic Novels & Literature
          </motion.p>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto"
          >
            Discover our curated collection of timeless literary masterpieces.
          </motion.p>
        </div>

        {/* Search Bar */}
        <div className="flex justify-center mb-10">
          <div className="relative w-full md:w-1/2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search books or authors..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#8E5A35] focus:border-[#8E5A35] outline-none transition-all shadow-sm"
            />
          </div>
        </div>

        {/* Books Grid */}
        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {filteredBooks.map((book, index) => (
              <motion.div 
                key={book.id}
                title={book.description}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all group flex flex-col relative"
              >
                <div className="relative h-64 overflow-hidden bg-gray-100">
                  <img 
                    src={book.image} 
                    alt={book.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gray-900/90 text-white p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-center z-10 pointer-events-none">
                    <p className="text-sm font-medium leading-relaxed">{book.description}</p>
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-grow bg-white z-20">
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen className="w-4 h-4 text-[#75C1E5]" />
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">{book.author}</span>
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-1 group-hover:text-[#8E5A35] transition-colors leading-tight">{book.title}</h3>
                  <p className="text-xs text-gray-400 mb-3 font-mono">ISBN: {book.isbn}</p>
                  
                  <div className="mt-auto pt-4 flex flex-col gap-3 border-t border-gray-100">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-lg text-[#8E5A35]">SSP {book.price.toLocaleString()}</span>
                    </div>
                    <button 
                      onClick={() => handleAddToCart(book.id)}
                      className={`w-full py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 font-medium transition-all shadow-sm ${
                        addedItems[book.id] 
                          ? 'bg-green-500 text-white hover:bg-green-600' 
                          : 'bg-[#8E5A35] text-white hover:bg-[#754a2c]'
                      }`}
                    >
                      {addedItems[book.id] ? (
                        <>
                          <Check className="w-4 h-4" /> Added to Cart
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-4 h-4" /> Add to Cart
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-200 shadow-sm">
            <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">No books found</h3>
            <p className="text-gray-500">Try adjusting your search term.</p>
          </div>
        )}
      </div>
    </section>
  );
}
