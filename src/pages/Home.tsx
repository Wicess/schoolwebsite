import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  BookOpen, 
  Users, 
  Award, 
  Globe, 
  ArrowRight, 
  Play,
  Calendar,
  MapPin,
  Phone
} from 'lucide-react'
import Animated3D from '../components/Animated3D'

const Home = () => {
  const features = [
    {
      icon: BookOpen,
      title: 'Academic Excellence',
      description: 'Comprehensive curriculum designed to challenge and inspire students to reach their full potential.'
    },
    {
      icon: Users,
      title: 'Expert Faculty',
      description: 'Experienced educators dedicated to nurturing intellectual growth and personal development.'
    },
    {
      icon: Award,
      title: 'Recognition & Awards',
      description: 'Consistently ranked among the top schools for academic achievement and student success.'
    },
    {
      icon: Globe,
      title: 'Global Perspective',
      description: 'International programs and cultural exchange opportunities to broaden students\' horizons.'
    }
  ]

  const stats = [
    { number: '95%', label: 'Graduation Rate' },
    { number: '500+', label: 'Students Enrolled' },
    { number: '50+', label: 'Expert Teachers' },
    { number: '25+', label: 'Years of Excellence' }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="container-custom section-padding relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Empowering Minds,
                <span className="block text-primary-200">Building Futures</span>
              </h1>
              <p className="text-xl text-primary-100 leading-relaxed">
                Excellence Academy provides world-class education that prepares students for success in an ever-changing world. 
                Join our community of learners and discover your potential.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/admissions" className="btn-primary bg-white text-primary-600 hover:bg-gray-100 inline-flex items-center justify-center">
                  Apply Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <button className="btn-secondary bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-600 inline-flex items-center justify-center">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Video
                </button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <Animated3D />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Floating Events Section */}
      <section className="py-8 bg-white/5 backdrop-blur-sm">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center"
          >
            <h3 className="text-2xl font-semibold text-white mb-6">Upcoming Events</h3>
            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex items-center space-x-4 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
              >
                <Calendar className="h-8 w-8 text-primary-200" />
                <div className="text-left">
                  <h4 className="font-medium text-white">Open House</h4>
                  <p className="text-primary-200">March 15, 2024</p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex items-center space-x-4 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
              >
                <Calendar className="h-8 w-8 text-primary-200" />
                <div className="text-left">
                  <h4 className="font-medium text-white">Science Fair</h4>
                  <p className="text-primary-200">March 22, 2024</p>
                </div>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-6"
            >
              <Link to="/contact" className="text-primary-200 hover:text-white transition-colors inline-flex items-center">
                View All Events
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Excellence Academy?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide a comprehensive educational experience that goes beyond traditional learning.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card text-center group hover:scale-105 transition-transform duration-200"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-200">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 text-white py-16">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Join our community of learners and discover the difference that quality education makes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/admissions" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
                Apply for Admission
              </Link>
              <Link to="/contact" className="btn-secondary bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-600">
                Schedule a Visit
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home 