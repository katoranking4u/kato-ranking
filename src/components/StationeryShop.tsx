import React, { useState, useMemo } from 'react';
import { Search, ShoppingCart, ChevronLeft, ChevronRight, Tag, Package, Check } from 'lucide-react';
import { motion } from 'motion/react';

const CATEGORIES = ['Writing Instruments', 'Paper & Notebooks', 'Office Essentials', 'Art & Craft', 'Filing & Storage', 'Desk Accessories'];
const ADJECTIVES = ['Premium', 'Standard', 'Eco-friendly', 'Colorful', 'Professional', 'Classic', 'Modern', 'Ergonomic', 'Heavy-Duty', 'Compact'];
const NOUNS: Record<string, string[]> = {
  'Writing Instruments': ['Ballpoint Pen', 'Gel Pen', 'Fountain Pen', 'HB Pencil', 'Highlighter', 'Permanent Marker', 'Whiteboard Marker', 'Mechanical Pencil'],
  'Paper & Notebooks': ['A4 Paper Ream', 'Spiral Notebook', 'Hardcover Journal', 'Sticky Notes', 'Legal Pad', 'Sketchbook', 'Graph Paper', 'Envelopes'],
  'Office Essentials': ['Stapler', 'Paper Clips Box', 'Binder Clips', 'Scissors', 'Tape Dispenser', 'Calculator', 'Rubber Bands', 'Hole Puncher'],
  'Art & Craft': ['Watercolors Set', 'Acrylic Paint', 'Paintbrushes', 'Crayons', 'Colored Pencils', 'Glue Stick', 'Craft Paper', 'Modeling Clay'],
  'Filing & Storage': ['Ring Binder', 'Manila Folders', 'Document Tray', 'Expanding File', 'Clear Books', 'Index Cards', 'Archive Box', 'Clipboard'],
  'Desk Accessories': ['Pen Holder', 'Desk Mat', 'Mouse Pad', 'Bookends', 'Paper Weight', 'Desk Organizer', 'Letter Opener', 'Calendar']
};

const NOUN_IMAGES: Record<string, string> = {
  'Ballpoint Pen': 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Gel Pen': 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Fountain Pen': 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'HB Pencil': 'https://images.unsplash.com/photo-1528048219511-2a1d2836ce1c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Highlighter': 'https://images.unsplash.com/photo-1580569214296-5cf2bffc5ce3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Permanent Marker': 'https://images.unsplash.com/photo-1580569214296-5cf2bffc5ce3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Whiteboard Marker': 'https://images.unsplash.com/photo-1580569214296-5cf2bffc5ce3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Mechanical Pencil': 'https://images.unsplash.com/photo-1528048219511-2a1d2836ce1c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',

  'A4 Paper Ream': 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Spiral Notebook': 'https://images.unsplash.com/photo-1531346878377-a541e4a115fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Hardcover Journal': 'https://images.unsplash.com/photo-1544816155-12df9643f363?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Sticky Notes': 'https://images.unsplash.com/photo-1517842645767-c639042777db?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Legal Pad': 'https://images.unsplash.com/photo-1584433144859-1fc3ab64a957?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Sketchbook': 'https://images.unsplash.com/photo-1544816155-12df9643f363?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Graph Paper': 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Envelopes': 'https://images.unsplash.com/photo-1579567761406-4684ee0c75b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',

  'Stapler': 'https://images.unsplash.com/photo-1505063366573-38928ae5567e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Paper Clips Box': 'https://images.unsplash.com/photo-1505063366573-38928ae5567e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Binder Clips': 'https://images.unsplash.com/photo-1505063366573-38928ae5567e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Scissors': 'https://images.unsplash.com/photo-1503792501406-2c40da09e1e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Tape Dispenser': 'https://images.unsplash.com/photo-1505063366573-38928ae5567e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Calculator': 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Rubber Bands': 'https://images.unsplash.com/photo-1505063366573-38928ae5567e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Hole Puncher': 'https://images.unsplash.com/photo-1505063366573-38928ae5567e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',

  'Watercolors Set': 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Acrylic Paint': 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Paintbrushes': 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Crayons': 'https://images.unsplash.com/photo-1456086272160-b28b0645b729?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Colored Pencils': 'https://images.unsplash.com/photo-1456086272160-b28b0645b729?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Glue Stick': 'https://images.unsplash.com/photo-1505063366573-38928ae5567e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Craft Paper': 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Modeling Clay': 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',

  'Ring Binder': 'https://images.unsplash.com/photo-1603796846097-bee99e4a601f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Manila Folders': 'https://images.unsplash.com/photo-1603796846097-bee99e4a601f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Document Tray': 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Expanding File': 'https://images.unsplash.com/photo-1603796846097-bee99e4a601f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Clear Books': 'https://images.unsplash.com/photo-1603796846097-bee99e4a601f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Index Cards': 'https://images.unsplash.com/photo-1517842645767-c639042777db?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Archive Box': 'https://images.unsplash.com/photo-1603796846097-bee99e4a601f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Clipboard': 'https://images.unsplash.com/photo-1584433144859-1fc3ab64a957?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',

  'Pen Holder': 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Desk Mat': 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Mouse Pad': 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Bookends': 'https://images.unsplash.com/photo-1544816155-12df9643f363?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Paper Weight': 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Desk Organizer': 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Letter Opener': 'https://images.unsplash.com/photo-1503792501406-2c40da09e1e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
  'Calendar': 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
};

// Generate 1050 items programmatically to fulfill the 1000+ items requirement
const generateItems = () => {
  const items = [];
  for (let i = 1; i <= 1050; i++) {
    const category = CATEGORIES[i % CATEGORIES.length];
    const categoryNouns = NOUNS[category];
    const noun = categoryNouns[i % categoryNouns.length];
    const adjective = ADJECTIVES[i % ADJECTIVES.length];
    const variant = i % 3 === 0 ? ' (Pack of 3)' : i % 5 === 0 ? ' (Box of 10)' : '';
    items.push({
      id: i,
      name: `${adjective} ${noun}${variant}`,
      category: category,
      price: Math.floor(Math.random() * 5000) + 500,
      image: NOUN_IMAGES[noun] || 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    });
  }
  return items;
};

const ALL_ITEMS = generateItems();

export default function StationeryShop() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [addedItems, setAddedItems] = useState<Record<number, boolean>>({});
  const itemsPerPage = 12;

  const handleAddToCart = (id: number) => {
    setAddedItems(prev => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setAddedItems(prev => ({ ...prev, [id]: false }));
    }, 2000);
  };

  const filteredItems = useMemo(() => {
    return ALL_ITEMS.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const currentItems = filteredItems.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory]);

  return (
    <section id="stationery" className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#75C1E5] font-semibold tracking-wide uppercase mb-2"
          >
            Stationery Shop
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl"
          >
            1000+ Stationery Items
          </motion.p>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto"
          >
            Browse our massive collection of office and school supplies. Everything you need, right here.
          </motion.p>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 items-center justify-between bg-gray-50 p-4 rounded-2xl border border-gray-100">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search 1000+ items..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-all"
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar" style={{ scrollbarWidth: 'none' }}>
            <button 
              onClick={() => setSelectedCategory('All')}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === 'All' ? 'bg-[#8E5A35] text-white' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}`}
            >
              All Items
            </button>
            {CATEGORIES.map(cat => (
              <button 
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === cat ? 'bg-[#8E5A35] text-white' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results Info */}
        <div className="mb-6 text-gray-500 text-sm flex items-center gap-2">
          <Package className="w-4 h-4" />
          Showing {filteredItems.length} items {selectedCategory !== 'All' && `in ${selectedCategory}`}
        </div>

        {/* Products Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {currentItems.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all group flex flex-col"
              >
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-[10px] font-bold text-[#8E5A35] uppercase tracking-wider shadow-sm">
                    {item.category}
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="font-bold text-gray-900 mb-1 group-hover:text-[#75C1E5] transition-colors line-clamp-2">{item.name}</h3>
                  <div className="mt-auto pt-4 flex flex-col gap-3 border-t border-gray-100">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-lg text-[#8E5A35]">SSP {item.price.toLocaleString()}</span>
                    </div>
                    <button 
                      onClick={() => handleAddToCart(item.id)}
                      className={`w-full py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 font-medium transition-all shadow-sm ${
                        addedItems[item.id]
                          ? 'bg-green-500 text-white hover:bg-green-600'
                          : 'bg-[#75C1E5] text-white hover:bg-[#5ba8cc]'
                      }`}
                    >
                      {addedItems[item.id] ? (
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
          <div className="text-center py-20 bg-gray-50 rounded-2xl border border-gray-100">
            <Tag className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">No items found</h3>
            <p className="text-gray-500">Try adjusting your search or category filter.</p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center gap-2">
            <button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <div className="flex items-center gap-1">
              <span className="px-4 py-2 rounded-lg bg-[#8E5A35] text-white font-medium">
                {currentPage}
              </span>
              <span className="text-gray-500 px-2">of</span>
              <span className="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 font-medium">
                {totalPages}
              </span>
            </div>

            <button 
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
