import { motion } from 'framer-motion'
import { 
  Target, 
  Eye, 
  Users, 
  Award, 
  Calendar,
  MapPin,
  Phone,
  Mail
} from 'lucide-react'

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for excellence in everything we do, setting high standards for academic achievement and personal growth.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building a supportive community where every student feels valued, respected, and empowered to succeed.'
    },
    {
      icon: Award,
      title: 'Innovation',
      description: 'Embracing innovative teaching methods and technologies to prepare students for the challenges of tomorrow.'
    },
    {
      icon: Eye,
      title: 'Integrity',
      description: 'Maintaining the highest standards of integrity, honesty, and ethical behavior in all our interactions.'
    }
  ]

  const timeline = [
    {
      year: '1995',
      title: 'School Founded',
      description: 'Excellence Academy was established with a vision to provide quality education.'
    },
    {
      year: '2000',
      title: 'First Graduation',
      description: 'Our first graduating class marked the beginning of our success story.'
    },
    {
      year: '2010',
      title: 'STEM Program Launch',
      description: 'Introduced comprehensive STEM programs to prepare students for future careers.'
    },
    {
      year: '2020',
      title: 'Digital Transformation',
      description: 'Implemented cutting-edge technology and online learning platforms.'
    },
    {
      year: '2024',
      title: '25th Anniversary',
      description: 'Celebrating 25 years of educational excellence and student success.'
    }
  ]

  const leadership = [
    {
      name: 'Dr. Sarah Johnson',
      position: 'Principal',
      description: 'With over 20 years of experience in education, Dr. Johnson leads our school with passion and dedication.'
    },
    {
      name: 'Mr. Michael Chen',
      position: 'Vice Principal',
      description: 'Specializing in curriculum development and student affairs, Mr. Chen ensures academic excellence.'
    },
    {
      name: 'Ms. Emily Rodriguez',
      position: 'Head of Academics',
      description: 'Ms. Rodriguez oversees our academic programs and teacher development initiatives.'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white py-20">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About Excellence Academy
            </h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto leading-relaxed">
              For over 25 years, we have been committed to providing exceptional education that empowers students 
              to become confident, compassionate, and successful individuals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                To provide a transformative educational experience that nurtures intellectual curiosity, 
                fosters personal growth, and prepares students to make meaningful contributions to society. 
                We believe in creating an inclusive environment where every student can thrive.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our comprehensive approach combines rigorous academics with character development, 
                ensuring students are well-prepared for higher education and beyond.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-primary-50 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-primary-600 mb-4">
                Our Vision
              </h3>
              <p className="text-gray-700 leading-relaxed">
                To be the leading educational institution that inspires lifelong learning, 
                promotes innovation, and develops global citizens who are ready to tackle 
                the challenges of the 21st century.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These fundamental principles guide everything we do at Excellence Academy.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card text-center group hover:scale-105 transition-transform duration-200"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-200">
                  <value.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A timeline of our school's growth and achievements over the years.
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-primary-200"></div>
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="card">
                      <div className="text-2xl font-bold text-primary-600 mb-2">
                        {item.year}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Leadership Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet the dedicated professionals who guide our school's mission and vision.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {leadership.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card text-center"
              >
                <div className="w-24 h-24 bg-primary-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Users className="h-12 w-12 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-primary-600 font-medium mb-4">
                  {member.position}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <MapPin className="h-12 w-12 text-primary-200 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Visit Us</h3>
              <p className="text-primary-100">
                123 Education Street<br />
                City, State 12345
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center"
            >
              <Phone className="h-12 w-12 text-primary-200 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Call Us</h3>
              <p className="text-primary-100">
                (555) 123-4567<br />
                Mon-Fri 8:00 AM - 4:00 PM
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center"
            >
              <Mail className="h-12 w-12 text-primary-200 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Email Us</h3>
              <p className="text-primary-100">
                info@excellenceacademy.edu<br />
                admissions@excellenceacademy.edu
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About 