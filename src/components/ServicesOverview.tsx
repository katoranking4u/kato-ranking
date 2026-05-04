import React from 'react';
import { motion } from 'motion/react';
import { Printer, PenTool, Monitor, Cpu, CheckCircle2 } from 'lucide-react';

export default function ServicesOverview() {
  const categories = [
    {
      title: 'PRESS',
      icon: <Printer className="w-8 h-8 text-[#8E5A35]" />,
      color: 'bg-[#8E5A35]',
      lightColor: 'bg-[#8E5A35]/10',
      items: [
        'Printing (Black/Color)',
        'Typesetting',
        'Scanning',
        'Sealing/Lamination',
        'Binding',
        'Paper Cutting',
        'Photocopying',
        'Printing Photos',
        'Color Photocopying',
        'Passport Photos'
      ]
    },
    {
      title: 'DESIGN',
      icon: <PenTool className="w-8 h-8 text-[#75C1E5]" />,
      color: 'bg-[#75C1E5]',
      lightColor: 'bg-[#75C1E5]/10',
      items: [
        'Logos/Budges',
        'Banners/Sign Posts',
        'ID Cards',
        'Business Cards',
        'Invitation Cards',
        'Photo Editing',
        'Success Cards',
        'Certificates',
        'T-Shirt Printing'
      ]
    },
    {
      title: 'TRAINING',
      icon: <Monitor className="w-8 h-8 text-[#8E5A35]" />,
      color: 'bg-[#8E5A35]',
      lightColor: 'bg-[#8E5A35]/10',
      items: [
        'Introduction to Computer',
        'Ms Word',
        'Ms Excel',
        'Ms Powerpoint',
        'Ms Publisher',
        'Internet',
        'Ms Database (Access)'
      ]
    },
    {
      title: 'IT',
      icon: <Cpu className="w-8 h-8 text-[#75C1E5]" />,
      color: 'bg-[#75C1E5]',
      lightColor: 'bg-[#75C1E5]/10',
      items: [
        'Windows Installation',
        'Computer Softwares',
        'Windows Update',
        'Android Dev\'t',
        'Software Training',
        'Troubleshooting'
      ]
    }
  ];

  return (
    <section id="services-overview" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-extrabold text-gray-900 sm:text-4xl mb-4"
          >
            Services Offered
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 italic"
          >
            "mention... we share and implement"
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full"
            >
              <div className={`${category.lightColor} p-6 flex flex-col items-center justify-center border-b border-gray-100`}>
                <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 tracking-wider uppercase">{category.title}</h3>
              </div>
              
              <div className="p-6 flex-grow">
                <ul className="space-y-3">
                  {category.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className={`w-5 h-5 shrink-0 mt-0.5 ${category.title === 'PRESS' || category.title === 'TRAINING' ? 'text-[#8E5A35]' : 'text-[#75C1E5]'}`} />
                      <span className="text-gray-700 font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
