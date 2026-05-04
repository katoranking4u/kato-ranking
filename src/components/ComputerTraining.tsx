import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Monitor, User, Mail, Phone, BookOpen, CheckCircle, Calendar, Clock, Award, Lock, LogOut, FileText, PlayCircle, Download } from 'lucide-react';

export default function ComputerTraining() {
  const [isRegistering, setIsRegistering] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('register');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    course: 'basic',
    schedule: 'morning'
  });
  
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  const courses = [
    { id: 'basic', name: 'Basic Computer Skills', duration: '4 Weeks', level: 'Beginner' },
    { id: 'office', name: 'Microsoft Office Suite', duration: '6 Weeks', level: 'Intermediate' },
    { id: 'design', name: 'Graphic Design (Adobe)', duration: '8 Weeks', level: 'Advanced' },
    { id: 'web', name: 'Web Development Basics', duration: '10 Weeks', level: 'Intermediate' }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (authMode === 'register') {
      setFormData(prev => ({ ...prev, [name]: value }));
    } else {
      setLoginData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    if (authMode === 'register') {
      setTimeout(() => {
        setIsSubmitted(true);
        setTimeout(() => {
          setIsSubmitted(false);
          setIsLoggedIn(true);
          setCurrentUser({
            name: `${formData.firstName} ${formData.lastName}`,
            email: formData.email,
            course: courses.find(c => c.id === formData.course),
            schedule: formData.schedule
          });
          setFormData({
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            password: '',
            course: 'basic',
            schedule: 'morning'
          });
        }, 2000);
      }, 1000);
    } else {
      // Login simulation
      setTimeout(() => {
        setIsLoggedIn(true);
        setCurrentUser({
          name: 'Student User',
          email: loginData.email,
          course: courses[0],
          schedule: 'morning'
        });
        setLoginData({ email: '', password: '' });
      }, 1000);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  return (
    <section id="training" className="py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#75C1E5]/5 blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[#8E5A35]/5 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#75C1E5]/10 text-[#75C1E5] font-semibold text-sm mb-4"
          >
            <Monitor className="w-4 h-4" />
            <span>Academy</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4"
          >
            Computer Training Center
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Master essential digital skills with our expert-led courses. Create a student account today to start your learning journey.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Course Information */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <Award className="w-6 h-6 text-[#8E5A35]" />
                Available Courses
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {courses.map((course, index) => (
                  <div key={course.id} className="p-5 rounded-2xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-md transition-all group">
                    <h4 className="font-bold text-gray-900 mb-2 group-hover:text-[#75C1E5] transition-colors">{course.name}</h4>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {course.duration}</span>
                      <span className="flex items-center gap-1"><BookOpen className="w-4 h-4" /> {course.level}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-[#8E5A35] rounded-3xl p-8 text-white relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
              <h3 className="text-2xl font-bold mb-4 relative z-10">Why Learn With Us?</h3>
              <ul className="space-y-4 relative z-10">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#75C1E5] shrink-0" />
                  <span>Hands-on practical training with modern equipment</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#75C1E5] shrink-0" />
                  <span>Experienced instructors with industry knowledge</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#75C1E5] shrink-0" />
                  <span>Recognized certificate upon course completion</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#75C1E5] shrink-0" />
                  <span>Flexible schedules (Morning, Afternoon, Evening)</span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Registration/Login Form or Dashboard */}
          <div className="lg:col-span-5">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 relative overflow-hidden h-full"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#75C1E5] to-[#8E5A35]"></div>
              
              {isLoggedIn && currentUser ? (
                <div className="flex flex-col h-full">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-1">Student Dashboard</h3>
                      <p className="text-gray-600 text-sm">Welcome back, {currentUser.name}</p>
                    </div>
                    <button 
                      onClick={handleLogout}
                      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="Log out"
                    >
                      <LogOut className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="bg-blue-50 rounded-xl p-4 mb-6 border border-blue-100">
                    <h4 className="font-semibold text-blue-900 mb-1">Current Enrollment</h4>
                    <p className="text-blue-800 font-medium">{currentUser.course.name}</p>
                    <p className="text-blue-600 text-sm mt-1 capitalize">Schedule: {currentUser.schedule}</p>
                  </div>

                  <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-[#8E5A35]" />
                    Course Materials
                  </h4>
                  
                  <div className="space-y-3 flex-grow">
                    <a href="#" className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:border-[#75C1E5] hover:bg-gray-50 transition-colors group">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 group-hover:text-[#75C1E5] transition-colors">Course Syllabus</p>
                          <p className="text-xs text-gray-500">PDF Document • 2.4 MB</p>
                        </div>
                      </div>
                      <Download className="w-5 h-5 text-gray-400 group-hover:text-[#75C1E5] transition-colors" />
                    </a>
                    
                    <a href="#" className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:border-[#75C1E5] hover:bg-gray-50 transition-colors group">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                          <PlayCircle className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 group-hover:text-[#75C1E5] transition-colors">Introduction Lecture</p>
                          <p className="text-xs text-gray-500">Video Recording • 45 mins</p>
                        </div>
                      </div>
                      <Download className="w-5 h-5 text-gray-400 group-hover:text-[#75C1E5] transition-colors" />
                    </a>
                    
                    <a href="#" className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:border-[#75C1E5] hover:bg-gray-50 transition-colors group">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 group-hover:text-[#75C1E5] transition-colors">Assignment 1</p>
                          <p className="text-xs text-gray-500">Word Document • Due in 3 days</p>
                        </div>
                      </div>
                      <Download className="w-5 h-5 text-gray-400 group-hover:text-[#75C1E5] transition-colors" />
                    </a>
                  </div>
                </div>
              ) : isSubmitted ? (
                <div className="text-center py-12">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <CheckCircle className="w-10 h-10 text-green-500" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Registration Successful!</h3>
                  <p className="text-gray-600">Your student account has been created. Logging you in...</p>
                </div>
              ) : (
                <>
                  <div className="mb-8 flex justify-between items-end border-b border-gray-100 pb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {authMode === 'register' ? 'Create Account' : 'Student Login'}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {authMode === 'register' ? 'Register to secure your spot.' : 'Access your course materials.'}
                      </p>
                    </div>
                    <button 
                      onClick={() => setAuthMode(authMode === 'register' ? 'login' : 'register')}
                      className="text-sm font-semibold text-[#75C1E5] hover:text-[#8E5A35] transition-colors"
                    >
                      {authMode === 'register' ? 'Login instead' : 'Register instead'}
                    </button>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    {authMode === 'register' && (
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-gray-700">First Name</label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input 
                              type="text" 
                              name="firstName"
                              required
                              value={formData.firstName}
                              onChange={handleInputChange}
                              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-all"
                              placeholder="John"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-gray-700">Last Name</label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input 
                              type="text" 
                              name="lastName"
                              required
                              value={formData.lastName}
                              onChange={handleInputChange}
                              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-all"
                              placeholder="Doe"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input 
                          type="email" 
                          name="email"
                          required
                          value={authMode === 'register' ? formData.email : loginData.email}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-all"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input 
                          type="password" 
                          name="password"
                          required
                          value={authMode === 'register' ? formData.password : loginData.password}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-all"
                          placeholder="••••••••"
                        />
                      </div>
                    </div>

                    {authMode === 'register' && (
                      <>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-gray-700">Phone Number</label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input 
                              type="tel" 
                              name="phone"
                              required
                              value={formData.phone}
                              onChange={handleInputChange}
                              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-all"
                              placeholder="+211 xx xxx xxxx"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-medium text-gray-700">Select Course</label>
                          <div className="relative">
                            <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <select 
                              name="course"
                              value={formData.course}
                              onChange={handleInputChange}
                              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-all appearance-none bg-white"
                            >
                              {courses.map(c => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-medium text-gray-700">Preferred Schedule</label>
                          <div className="relative">
                            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <select 
                              name="schedule"
                              value={formData.schedule}
                              onChange={handleInputChange}
                              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#75C1E5] focus:border-[#75C1E5] outline-none transition-all appearance-none bg-white"
                            >
                              <option value="morning">Morning (8:00 AM - 12:00 PM)</option>
                              <option value="afternoon">Afternoon (1:00 PM - 5:00 PM)</option>
                              <option value="evening">Evening (5:30 PM - 8:30 PM)</option>
                            </select>
                          </div>
                        </div>
                      </>
                    )}

                    <button 
                      type="submit"
                      className="w-full py-4 px-6 rounded-xl bg-[#75C1E5] hover:bg-[#5ba8cc] text-white font-bold text-lg transition-colors shadow-lg shadow-[#75C1E5]/30 mt-4"
                    >
                      {authMode === 'register' ? 'Register & Create Account' : 'Log In to Dashboard'}
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
