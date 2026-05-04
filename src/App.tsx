import {
  Monitor,
  Printer,
  Copy,
  Image as ImageIcon,
  PenTool,
  Scan,
  Award,
  BookOpen,
  Receipt,
  Layers,
  FileText,
  Wifi,
  Box,
  MonitorPlay,
  RefreshCw,
  MapPin,
  Phone,
  Mail,
  ChevronRight,
  Laptop,
  Code,
  Lightbulb,
  Cloud,
  ShieldCheck,
  Upload,
  User,
  HeartPulse,
  Users,
  CreditCard,
  GraduationCap,
  Briefcase,
  CheckSquare,
  FileBadge,
  Star,
  Quote
} from 'lucide-react';
import { motion } from 'motion/react';
import StationeryShop from './components/StationeryShop';
import BookStore from './components/BookStore';
import ComputerTraining from './components/ComputerTraining';
import ServicesOverview from './components/ServicesOverview';

export default function App() {
  const services = [
    { 
      name: 'Basic Computer Training', 
      icon: <Monitor className="w-6 h-6" />,
      image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Comprehensive computer studies from beginner to advanced levels.',
      value: 'Master essential computer skills for personal and professional growth.'
    },
    { 
      name: 'Printing & Photocopying', 
      icon: <Printer className="w-6 h-6" />,
      image: 'https://images.unsplash.com/photo-1562564055-71e051d33c19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'High-quality black & white and color printing and copying services.',
      value: 'Fast, reliable, and crisp document reproduction.'
    },
    { 
      name: 'Photo Printing & Scanning', 
      icon: <Scan className="w-6 h-6" />,
      image: 'https://images.unsplash.com/photo-1588693959306-4120eb43e12b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Clear photo printing and high-resolution document scanning.',
      value: 'Preserve your physical memories and digitize important documents.'
    },
    { 
      name: 'Logo & Certificate Design', 
      icon: <PenTool className="w-6 h-6" />,
      image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Professional graphic design for branding and official certificates.',
      value: 'Stand out with unique logos and beautifully crafted certificates.'
    },
    { 
      name: 'Binding & Lamination', 
      icon: <Layers className="w-6 h-6" />,
      image: 'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Secure document binding and protective sealing/lamination.',
      value: 'Keep your documents organized, professional, and safe from damage.'
    },
    { 
      name: 'Receipt Books', 
      icon: <Receipt className="w-6 h-6" />,
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Custom designed and printed receipt books for your business.',
      value: 'Maintain professional transaction records for your customers.'
    },
    { 
      name: 'CV. Writing', 
      icon: <FileText className="w-6 h-6" />,
      image: 'https://images.unsplash.com/photo-1586281380117-5a60ae2050cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Professional Curriculum Vitae writing and formatting services.',
      value: 'Boost your career prospects with a standout, professional CV.'
    },
    { 
      name: 'Wi-Fi Available', 
      icon: <Wifi className="w-6 h-6" />,
      image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Fast and reliable internet access available at our shop.',
      value: 'Stay connected, browse, and download with high-speed internet.'
    },
    { 
      name: 'Windows Install & Update', 
      icon: <MonitorPlay className="w-6 h-6" />,
      image: 'https://images.unsplash.com/photo-1633419461186-7d40a38105ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Fresh Windows OS installations and system updates.',
      value: 'Ensure your computer runs smoothly, securely, and efficiently.'
    },
    { 
      name: 'Microsoft Word & Softwares', 
      icon: <Box className="w-6 h-6" />,
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Installation of MS Word and other essential computer softwares.',
      value: 'Equip your PC with the necessary tools for productivity.'
    },
    { 
      name: 'Adobe Photoshop', 
      icon: <ImageIcon className="w-6 h-6" />,
      image: 'https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Setup and installation of Adobe Photoshop software.',
      value: 'Unlock your creative potential with industry-standard photo editing.'
    },
    { 
      name: 'Adobe Illustrator', 
      icon: <PenTool className="w-6 h-6" />,
      image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Setup and installation of Adobe Illustrator software.',
      value: 'Create stunning vector graphics with professional design tools.'
    },
    { 
      name: 'Stationery Supplies', 
      icon: <BookOpen className="w-6 h-6" />,
      image: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'High-quality office, school, and general stationery supplies.',
      value: 'Find all your essential writing materials and office supplies conveniently in one place.'
    }
  ];

  const testimonials = [
    {
      name: "John Doe",
      service: "Basic Computer Training",
      text: "The training was incredibly helpful. I started with zero knowledge and now I feel confident using a computer for my daily tasks.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    {
      name: "Jane Smith",
      service: "Logo & Certificate Design",
      text: "Kurkulon Tech Kings designed an amazing logo for my new business. They were fast, professional, and really understood my vision.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    {
      name: "Michael Johnson",
      service: "Windows Install & Update",
      text: "My laptop was running so slow, but after they installed a fresh copy of Windows and updated everything, it feels brand new again!",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <a href="#home" className="flex-shrink-0 flex items-center gap-3">
                <img src="/logo.png" alt="Kurkulon Tech Kings Logo" className="h-12 md:h-16 w-auto object-contain" />
                <div className="hidden sm:flex flex-col">
                  <span className="text-xl font-bold text-gray-900 tracking-tight leading-none">KURUKULON</span>
                  <span className="text-sm font-light text-[#75C1E5] leading-none mt-1">high tech</span>
                </div>
              </a>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-600 hover:text-[#8E5A35] font-medium transition-colors">Home</a>
              <a href="#services" className="text-gray-600 hover:text-[#8E5A35] font-medium transition-colors">Services</a>
              <a href="#stationery" className="text-gray-600 hover:text-[#8E5A35] font-medium transition-colors">Stationery</a>
              <a href="#bookstore" className="text-gray-600 hover:text-[#8E5A35] font-medium transition-colors">Books</a>
              <a href="#training" className="text-gray-600 hover:text-[#8E5A35] font-medium transition-colors">Training</a>
              <a href="#apply" className="text-gray-600 hover:text-[#8E5A35] font-medium transition-colors">Apply</a>
              <a href="#contact" className="bg-[#75C1E5] text-white px-5 py-2 rounded-full font-medium hover:bg-[#5ba8cc] transition-colors">Contact Us</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative bg-[#111827] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-r from-[#8E5A35] to-[#75C1E5] mix-blend-multiply" />
          {/* Abstract pattern background */}
          <svg className="absolute left-full transform -translate-y-1/4 -translate-x-1/4" width="404" height="784" fill="none" viewBox="0 0 404 784">
            <defs>
              <pattern id="b1e6e422-73f8-40a6-b5f9-c8586e37e0f7" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <rect x="0" y="0" width="4" height="4" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="404" height="784" fill="url(#b1e6e422-73f8-40a6-b5f9-c8586e37e0f7)" />
          </svg>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="md:w-2/3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[#75C1E5] text-sm font-medium mb-6">
              <span className="flex h-2 w-2 rounded-full bg-[#75C1E5]"></span>
              mention... we share and implement
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
              <span className="block mb-2">KURUKULON</span>
              <span className="text-[#75C1E5]">high tech</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl">
              Your premier destination for Press, Design, Training, and IT solutions. We are your one-stop tech hub at Jebel Market, along Kampala Street.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#services" className="inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-[#8E5A35] hover:bg-[#7a4d2d] transition-colors">
                Explore Services
              </a>
              <a href="#apply" className="inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-[#75C1E5] hover:bg-[#5ba8cc] transition-colors">
                Apply Now
              </a>
              <a href="#training" className="inline-flex justify-center items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-colors">
                Computer Training
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Training Highlight Section */}
      <section id="training" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F9FAFB] rounded-3xl overflow-hidden shadow-sm border border-gray-100">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="p-10 lg:p-16 flex flex-col justify-center">
                <div className="w-14 h-14 bg-[#75C1E5]/20 rounded-xl flex items-center justify-center mb-6">
                  <Laptop className="w-8 h-8 text-[#75C1E5]" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Computer Training</h2>
                <h3 className="text-xl font-medium text-[#8E5A35] mb-6">Beginner to Advanced</h3>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Master the digital world with our comprehensive computer studies program. Whether you're just starting out or looking to upgrade your skills, our tailored courses will help you achieve your goals.
                </p>
                <ul className="space-y-3 mb-8">
                  {['Basic Computer Operations', 'Microsoft Office Suite', 'Internet & Email', 'Advanced Software Training'].map((item, i) => (
                    <li key={i} className="flex items-center text-gray-700">
                      <ChevronRight className="w-5 h-5 text-[#75C1E5] mr-2" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div>
                  <a href="#contact" className="text-[#8E5A35] font-semibold hover:text-[#7a4d2d] flex items-center">
                    Enroll Today <ChevronRight className="w-4 h-4 ml-1" />
                  </a>
                </div>
              </div>
              <div className="bg-gray-200 relative min-h-[300px]">
                <div className="absolute inset-0 bg-gradient-to-br from-[#8E5A35]/80 to-[#75C1E5]/80 mix-blend-multiply z-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Computer Training" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 z-20 flex items-center justify-center p-8 text-center">
                  <h3 className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg">COMPUTER STUDIES</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <ServicesOverview />

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#75C1E5] font-semibold tracking-wide uppercase mb-2"
            >
              What We Offer
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl"
            >
              Our Professional Services
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto"
            >
              From computer training and document processing to software installations, we provide reliable and fast services to meet all your needs.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="relative bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full overflow-hidden"
              >
                {/* Image Container */}
                <div className={`relative h-48 w-full overflow-hidden shrink-0 ${service.image.includes('wikipedia') ? 'bg-white p-6' : ''}`}>
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent z-10 pointer-events-none"></div>
                  <img 
                    src={service.image} 
                    alt={service.name} 
                    className={`w-full h-full group-hover:scale-105 transition-transform duration-700 ${service.image.includes('wikipedia') ? 'object-contain' : 'object-cover'}`} 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-4 left-6 z-20 w-12 h-12 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#8E5A35] shadow-lg group-hover:bg-[#8E5A35] group-hover:text-white transition-all duration-300">
                    {service.icon}
                  </div>
                </div>
                
                {/* Content Container */}
                <div className="p-6 flex flex-col flex-grow relative gap-4">
                  {/* Decorative background element */}
                  <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-gradient-to-br from-[#75C1E5]/20 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none"></div>
                  
                  <h3 className="relative z-10 text-xl font-bold text-gray-900 group-hover:text-[#8E5A35] transition-colors">{service.name}</h3>
                  
                  <p className="relative z-10 text-gray-600 flex-grow leading-relaxed text-sm">
                    {service.description}
                  </p>
                  
                  <div className="relative z-10 p-4 bg-[#F9FAFB] rounded-xl border border-gray-100 group-hover:border-[#75C1E5]/30 group-hover:bg-[#75C1E5]/5 transition-colors mt-auto flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#75C1E5] shrink-0"></div>
                      <span className="text-[10px] font-bold text-gray-900 uppercase tracking-wider">Value Proposition</span>
                    </div>
                    <p className="text-gray-700 text-xs font-medium leading-relaxed">{service.value}</p>
                  </div>
                  
                  {service.name === 'Basic Computer Training' && (
                    <a 
                      href="#training"
                      className="relative z-10 mt-2 w-full py-2.5 rounded-xl bg-[#75C1E5] hover:bg-[#5ba8cc] text-white font-medium text-sm text-center transition-colors shadow-sm"
                    >
                      Register Now
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Computer Training Section */}
      <ComputerTraining />

      {/* Stationery Shop Section */}
      <StationeryShop />

      {/* Book Store Section */}
      <BookStore />

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#75C1E5] font-semibold tracking-wide uppercase mb-2"
            >
              Testimonials
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl"
            >
              What Our Clients Say
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto"
            >
              Don't just take our word for it. Here's what some of our satisfied customers have to say about our services.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-50 rounded-2xl p-8 relative shadow-sm border border-gray-100"
              >
                <Quote className="absolute top-6 right-6 w-10 h-10 text-[#75C1E5]/20" />
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#8E5A35] text-[#8E5A35]" />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-8 relative z-10">"{testimonial.text}"</p>
                <div className="flex items-center gap-4 mt-auto">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name} 
                    className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-[#75C1E5] font-medium">{testimonial.service}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form Section */}
      <section id="apply" className="py-20 bg-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-[#75C1E5] font-semibold tracking-wide uppercase mb-2">Join Us</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Course Application Form
            </p>
            <p className="mt-4 max-w-2xl text-lg text-gray-500 mx-auto">
              Complete all appropriate sections below. A non-refundable application fee of SSP 10,000 applies.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200">
            <form className="p-8 md:p-12 space-y-10">
              
              {/* Applicant Details */}
              <div>
                <h3 className="text-xl font-bold text-[#8E5A35] flex items-center gap-2 mb-6 border-b pb-2">
                  <User className="w-6 h-6" /> Applicant's Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name(s)</label>
                    <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-colors" placeholder="Enter your full name in block letters" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Citizenship (Nationality)</label>
                    <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-colors" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Marital Status</label>
                      <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-colors bg-white">
                        <option>Single</option>
                        <option>Married</option>
                        <option>Divorced</option>
                        <option>Others</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                      <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-colors bg-white">
                        <option>Male</option>
                        <option>Female</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Origin</label>
                    <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                    <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">County</label>
                    <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Home Location (Current Address)</label>
                    <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Contact Number</label>
                    <input type="tel" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-colors" />
                  </div>
                </div>
              </div>

              {/* Health Status */}
              <div>
                <h3 className="text-xl font-bold text-[#8E5A35] flex items-center gap-2 mb-6 border-b pb-2">
                  <HeartPulse className="w-6 h-6" /> Health Status
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Any Form of Disability?</label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="disability" className="text-[#75C1E5] focus:ring-[#75C1E5]" /> Yes</label>
                      <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="disability" className="text-[#75C1E5] focus:ring-[#75C1E5]" defaultChecked /> No</label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">If yes, please provide details</label>
                    <textarea className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-colors" rows={2}></textarea>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Enclosed letter from GP/Specialist?</label>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="gp_letter" className="text-[#75C1E5] focus:ring-[#75C1E5]" /> Yes</label>
                        <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="gp_letter" className="text-[#75C1E5] focus:ring-[#75C1E5]" /> No</label>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Enclosed report from Educational Psychologist?</label>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="psych_report" className="text-[#75C1E5] focus:ring-[#75C1E5]" /> Yes</label>
                        <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="psych_report" className="text-[#75C1E5] focus:ring-[#75C1E5]" /> No</label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Next of Kin */}
              <div>
                <h3 className="text-xl font-bold text-[#8E5A35] flex items-center gap-2 mb-6 border-b pb-2">
                  <Users className="w-6 h-6" /> Next of Kin Status
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Relation to Applicant</label>
                    <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-colors" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-colors" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Contact</label>
                    <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-colors" />
                  </div>
                </div>
              </div>

              {/* Fee Payment & Logistics */}
              <div>
                <h3 className="text-xl font-bold text-[#8E5A35] flex items-center gap-2 mb-6 border-b pb-2">
                  <CreditCard className="w-6 h-6" /> Fee Payment & Logistics
                </h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Guarantee of Fee Payment</label>
                    <div className="flex flex-wrap gap-6">
                      {['Parent', 'Guardian', 'Self', 'Sponsor', 'Employer'].map(payer => (
                        <label key={payer} className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="fee_payer" className="text-[#75C1E5] focus:ring-[#75C1E5]" /> {payer}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <div className="md:col-span-2">
                      <p className="text-sm text-gray-500 mb-4 italic">If not self, please give details below:</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Name (Company/Organization)</label>
                      <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-colors bg-white" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Relationship</label>
                      <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-colors bg-white" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Contacts (Tel/Mobile)</label>
                      <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-colors bg-white" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                      <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-colors bg-white" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Preferred Start Date / Time Allocation</label>
                    <div className="flex flex-wrap gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="time_slot" className="text-[#75C1E5] focus:ring-[#75C1E5]" /> 8:30 am – 12:00 pm
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="time_slot" className="text-[#75C1E5] focus:ring-[#75C1E5]" /> 2:30 pm – 5:00 pm
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Education & Employment */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <h3 className="text-xl font-bold text-[#8E5A35] flex items-center gap-2 mb-6 border-b pb-2">
                    <GraduationCap className="w-6 h-6" /> Education
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Name of School</label>
                      <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Level Attended</label>
                      <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-colors" />
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#8E5A35] flex items-center gap-2 mb-6 border-b pb-2">
                    <Briefcase className="w-6 h-6" /> Employment Details
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                      <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Position (Title)</label>
                      <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-colors" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Course Selection */}
              <div>
                <h3 className="text-xl font-bold text-[#8E5A35] flex items-center gap-2 mb-6 border-b pb-2">
                  <CheckSquare className="w-6 h-6" /> Packages Applied For
                </h3>
                <p className="text-sm text-gray-500 mb-6 italic">NB: Check with the price list before choosing any course.</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Basic Courses */}
                  <div className="bg-white border border-[#8E5A35]/20 rounded-xl overflow-hidden">
                    <div className="bg-[#8E5A35] text-white px-4 py-3 font-bold">BASIC COMPUTER COURSES</div>
                    <div className="p-4 space-y-3">
                      {[
                        'Introduction to computer', 'MS PowerPoint',
                        'MS Word', 'MS Publisher',
                        'MS Excel', 'MS Access (Database)',
                        'CV writing.', 'Internet'
                      ].map(course => (
                        <label key={course} className="flex items-center gap-3 cursor-pointer p-2 hover:bg-gray-50 rounded-lg transition-colors">
                          <input type="checkbox" className="w-5 h-5 text-[#8E5A35] rounded border-gray-300 focus:ring-[#8E5A35]" />
                          <span className="text-gray-700 font-medium">{course}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Special Courses */}
                  <div className="bg-white border border-[#75C1E5]/30 rounded-xl overflow-hidden">
                    <div className="bg-[#75C1E5] text-white px-4 py-3 font-bold">SPECIAL COURSES ON DEMAND</div>
                    <div className="p-4 space-y-3">
                      {[
                        'Adobe Illustrator', 'Basic HTML',
                        'Adobe InDesign', 'Basic JAVA language',
                        'Adobe Dreamweaver', 'Android Development',
                        'PHP', 'Art and Design',
                        'Adobe Photoshop', 'Basic English Language'
                      ].map(course => (
                        <label key={course} className="flex items-center gap-3 cursor-pointer p-2 hover:bg-gray-50 rounded-lg transition-colors">
                          <input type="checkbox" className="w-5 h-5 text-[#75C1E5] rounded border-gray-300 focus:ring-[#75C1E5]" />
                          <span className="text-gray-700 font-medium">{course}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Documents & Attestation */}
              <div className="bg-gray-50 p-6 md:p-8 rounded-2xl border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-6">
                  <FileBadge className="w-6 h-6 text-[#8E5A35]" /> Required Documents & Attestation
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-[#75C1E5] transition-colors cursor-pointer bg-white">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm font-medium text-gray-700">Upload National ID Copy</p>
                    <p className="text-xs text-gray-500 mt-1">PDF, JPG or PNG</p>
                  </div>
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-[#75C1E5] transition-colors cursor-pointer bg-white">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm font-medium text-gray-700">Upload Recent Color Photo</p>
                    <p className="text-xs text-gray-500 mt-1">Passport size (JPG/PNG)</p>
                  </div>
                </div>

                <div className="space-y-4 border-t border-gray-200 pt-6">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" className="mt-1 w-5 h-5 text-[#8E5A35] rounded border-gray-300 focus:ring-[#8E5A35]" required />
                    <span className="text-gray-700 text-sm leading-relaxed">
                      I hereby certify that the information given in this application is correct and complete to the best of my knowledge, and hereby give my permission to the Admissions Office to obtain any verification deemed necessary to process my application.
                    </span>
                  </label>
                  <div className="pt-4">
                    <button type="button" className="w-full md:w-auto px-8 py-4 bg-[#8E5A35] hover:bg-[#7a4d2d] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
                      Submit Application <ChevronRight className="w-5 h-5" />
                    </button>
                    <p className="text-xs text-gray-500 mt-3 text-center md:text-left">
                      Application and Admission fees (SSP 10,000) must be paid at once after returning the form.
                    </p>
                  </div>
                </div>
              </div>

            </form>
          </div>
        </div>
      </section>

      {/* Contact & Location Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#111827] rounded-3xl overflow-hidden shadow-xl">
            <div className="grid md:grid-cols-2">
              <div className="p-10 lg:p-16">
                <h2 className="text-3xl font-bold text-white mb-8">Get In Touch</h2>
                
                <div className="space-y-8">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-md bg-[#8E5A35] text-white">
                        <Phone className="h-6 w-6" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg leading-6 font-medium text-white">Contact Numbers</h3>
                      <p className="mt-2 text-base text-gray-300">
                        +211 911 622 434<br />
                        +211 981 680 455<br />
                        0981 680 455<br />
                        0921 111 843
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-md bg-[#75C1E5] text-white">
                        <Mail className="h-6 w-6" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg leading-6 font-medium text-white">Email Address</h3>
                      <p className="mt-2 text-base text-gray-300">
                        kurkulontechkings@gmail.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-md bg-white/10 text-white">
                        <MapPin className="h-6 w-6" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg leading-6 font-medium text-white">Location</h3>
                      <p className="mt-2 text-base text-gray-300">
                        Jebel Market<br />
                        Along Kampala Street
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="relative h-64 md:h-auto bg-gray-800">
                {/* Map placeholder - using a stylized abstract map representation */}
                <div className="absolute inset-0 bg-[#1f2937] p-8 flex flex-col items-center justify-center text-center">
                  <MapPin className="w-16 h-16 text-[#75C1E5] mb-4 opacity-80" />
                  <h3 className="text-xl font-bold text-white mb-2">Visit Our Shop</h3>
                  <p className="text-gray-400">Jebel Market, Along Kampala Street</p>
                  <div className="mt-6 px-4 py-2 bg-white/5 rounded-lg border border-white/10 text-sm text-gray-300">
                    KURUKULON high tech
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <a href="#home">
                <img src="/logo.png" alt="Kurkulon Tech Kings Logo" className="h-10 md:h-12 w-auto object-contain bg-white px-3 py-1.5 rounded-xl" />
              </a>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-gray-400 text-sm mb-2">
                mention... we share and implement
              </p>
              <p className="text-gray-500 text-sm">
                &copy; 2026 KURUKULON high tech. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
