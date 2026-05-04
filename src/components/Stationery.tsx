import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, ShoppingBag, Filter, ChevronRight, Package } from 'lucide-react';

const categories = [
  { name: "All Items", count: 1107 },
  { name: "Paper Products", count: 342 },
  { name: "Writing Instruments", count: 215 },
  { name: "Office Supplies", count: 189 },
  { name: "Organization", count: 156 },
  { name: "Art & Craft", count: 120 },
  { name: "Tech Accessories", count: 85 }
];

const inventory = [
  { id: 1, name: "Premium A4 Copy Paper (500 Sheets)", category: "Paper Products", image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=500&q=80" },
  { id: 2, name: "Executive Ballpoint Pens (Box of 50)", category: "Writing Instruments", image: "https://images.unsplash.com/photo-1580569214296-5ce6ae152a27?w=500&q=80" },
  { id: 3, name: "Spiral Bound Ruled Notebooks", category: "Paper Products", image: "https://images.unsplash.com/photo-1531346878377-a541e4a0ecce?w=500&q=80" },
  { id: 4, name: "Heavy Duty Desktop Stapler", category: "Office Supplies", image: "https://images.unsplash.com/photo-1505075932212-c0e461b67eb3?w=500&q=80" },
  { id: 5, name: "Scientific Calculator FX-991", category: "Tech Accessories", image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f6ab?w=500&q=80" },
  { id: 6, name: "Highlighter Set (6 Vibrant Colors)", category: "Writing Instruments", image: "https://images.unsplash.com/photo-1583485088016-7011f0c84d1e?w=500&q=80" },
  { id: 7, name: "Arch Lever Files (A4 Size)", category: "Organization", image: "https://images.unsplash.com/photo-1616628188550-808682f3225c?w=500&q=80" },
  { id: 8, name: "Sticky Notes Cube (Multi-color)", category: "Paper Products", image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=500&q=80" },
  { id: 9, name: "Whiteboard Markers (Pack of 4)", category: "Writing Instruments", image: "https://images.unsplash.com/photo-1583485088016-7011f0c84d1e?w=500&q=80" },
  { id: 10, name: "Binder Clips Assorted Sizes", category: "Office Supplies", image: "https://images.unsplash.com/photo-1505075932212-c0e461b67eb3?w=500&q=80" },
  { id: 11, name: "Professional Acrylic Paint Set", category: "Art & Craft", image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=500&q=80" },
  { id: 12, name: "USB Flash Drive 64GB", category: "Tech Accessories", image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=500&q=80" },
  { id: 13, name: "Geometry Math Set", category: "Writing Instruments", image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=500&q=80" },
  { id: 14, name: "Desk Organizer Mesh", category: "Organization", image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=500&q=80" },
  { id: 15, name: "Envelopes DL Size (Box of 500)", category: "Paper Products", image: "https://images.unsplash.com/photo-1579567761406-4684ee0c75b6?w=500&q=80" },
  { id: 16, name: "Correction Fluid / Pens", category: "Writing Instruments", image: "https://images.unsplash.com/photo-1580569214296-5ce6ae152a27?w=500&q=80" },
];

export default function Stationery() {
  const [activeCategory, setActiveCategory] = useState("All Items");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = inventory.filter(item => {
    const matchesCategory = activeCategory === "All Items" || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="stationery" className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#8E5A35] font-semibold tracking-wide uppercase mb-2"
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
            Over 1,000+ Items In Stock
          </motion.p>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto"
          >
            We carry a massive inventory of office supplies, school materials, and tech accessories. Everything you need under one roof.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Categories */}
          <div className="w-full lg:w-1/4">
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 sticky top-24">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Filter className="w-5 h-5 text-[#75C1E5]" /> Categories
              </h3>
              <ul className="space-y-2">
                {categories.map((cat) => (
                  <li key={cat.name}>
                    <button
                      onClick={() => setActiveCategory(cat.name)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-colors ${
                        activeCategory === cat.name 
                          ? 'bg-[#8E5A35] text-white font-medium shadow-md' 
                          : 'text-gray-600 hover:bg-white hover:shadow-sm'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        activeCategory === cat.name ? 'bg-white/20' : 'bg-gray-200 text-gray-500'
                      }`}>
                        {cat.count}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              
              <div className="mt-8 p-4 bg-[#75C1E5]/10 rounded-xl border border-[#75C1E5]/20">
                <div className="flex items-center gap-3 mb-2">
                  <Package className="w-6 h-6 text-[#75C1E5]" />
                  <h4 className="font-bold text-gray-900">Bulk Orders</h4>
                </div>
                <p className="text-sm text-gray-600 mb-3">We supply schools and offices at wholesale prices.</p>
                <a href="#contact" className="text-sm font-bold text-[#8E5A35] hover:text-[#7a4d2d] flex items-center">
                  Request a Quote <ChevronRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="w-full lg:w-3/4">
            {/* Search Bar */}
            <div className="mb-8 relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search from our 1,000+ stationery items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#75C1E5] focus:border-transparent outline-none shadow-sm transition-all text-gray-900"
              />
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all group flex flex-col"
                >
                  <div className="h-48 overflow-hidden relative bg-gray-100">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-[#8E5A35] shadow-sm">
                      In Stock
                    </div>
                  </div>
                  <div className="p-5 flex flex-col flex-grow">
                    <span className="text-xs font-semibold text-[#75C1E5] uppercase tracking-wider mb-2">{item.category}</span>
                    <h3 className="font-bold text-gray-900 mb-4 line-clamp-2 group-hover:text-[#8E5A35] transition-colors">{item.name}</h3>
                    <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-sm text-gray-500">Available in-store</span>
                      <button className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-[#8E5A35] group-hover:text-white transition-colors">
                        <ShoppingBag className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredItems.length === 0 && (
              <div className="text-center py-20 bg-gray-50 rounded-2xl border border-gray-100">
                <Package className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">No items found</h3>
                <p className="text-gray-500">Try adjusting your search query or category filter.</p>
              </div>
            )}

            {filteredItems.length > 0 && (
              <div className="mt-12 text-center">
                <p className="text-gray-500 mb-4">Showing {filteredItems.length} sample items of {categories.find(c => c.name === activeCategory)?.count || 1107} in this category.</p>
                <button className="px-8 py-3 bg-white border-2 border-[#75C1E5] text-[#75C1E5] font-bold rounded-xl hover:bg-[#75C1E5] hover:text-white transition-colors shadow-sm">
                  Visit Store to See All 1,000+ Items
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
