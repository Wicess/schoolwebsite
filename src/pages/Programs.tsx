import { motion } from 'framer-motion'
import { 
  BookOpen, 
  Calculator, 
  Palette, 
  Globe, 
  Music, 
  Trophy,
  Users,
  Clock,
  Award,
  ArrowRight
} from 'lucide-react'

const Programs = () => {
  const academicPrograms = [
    {
      icon: BookOpen,
      title: 'Elementary School',
      grades: 'K-5',
      description: 'Foundational learning with focus on reading, writing, and basic mathematics. Includes art, music, and physical education.',
      features: ['Small class sizes', 'Individual attention', 'Creative learning', 'Character development']
    },
    {
      icon: Calculator,
      title: 'Middle School',
      grades: '6-8',
      description: 'Comprehensive curriculum preparing students for high school with advanced subjects and critical thinking skills.',
      features: ['STEM focus', 'Project-based learning', 'Leadership development', 'College preparation']
    },
    {
      icon: Globe,
      title: 'High School',
      grades: '9-12',
      description: 'College-preparatory program with AP courses, career guidance, and specialized tracks for different interests.',
      features: ['AP courses', 'Career counseling', 'Dual enrollment', 'College prep']
    }
  ]

  const specialPrograms = [
    {
      icon: Palette,
      title: 'Arts & Creative Expression',
      description: 'Comprehensive arts program including visual arts, music, theater, and creative writing.',
      activities: ['Visual Arts', 'Music Performance', 'Theater Production', 'Creative Writing']
    },
    {
      icon: Trophy,
      title: 'Athletics & Sports',
      description: 'Competitive sports programs promoting teamwork, discipline, and physical fitness.',
      activities: ['Basketball', 'Soccer', 'Track & Field', 'Swimming', 'Tennis']
    },
    {
      icon: Users,
      title: 'Leadership & Service',
      description: 'Programs designed to develop leadership skills and community service involvement.',
      activities: ['Student Council', 'Community Service', 'Peer Mentoring', 'Leadership Workshops']
    },
    {
      icon: Award,
      title: 'STEM & Innovation',
      description: 'Advanced science, technology, engineering, and mathematics programs with hands-on projects.',
      activities: ['Robotics Club', 'Science Fair', 'Coding Classes', 'Engineering Projects']
    }
  ]

  const extracurricularActivities = [
    {
      category: 'Academic Clubs',
      activities: ['Math Club', 'Science Olympiad', 'Debate Team', 'Model UN', 'Chess Club']
    },
    {
      category: 'Arts & Culture',
      activities: ['Choir', 'Band', 'Drama Club', 'Art Club', 'Photography Club']
    },
    {
      category: 'Technology',
      activities: ['Coding Club', 'Robotics Team', 'Digital Media', 'Web Design', '3D Printing']
    },
    {
      category: 'Community Service',
      activities: ['Environmental Club', 'Peer Tutoring', 'Food Drive', 'Senior Center Visits']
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
              Academic Programs
            </h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto leading-relaxed">
              Discover our comprehensive educational programs designed to nurture intellectual growth, 
              creativity, and character development at every stage of learning.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Academic Programs */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Academic Excellence
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our structured academic programs provide a solid foundation for lifelong learning and success.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {academicPrograms.map((program, index) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card group hover:scale-105 transition-transform duration-200"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-200">
                  <program.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {program.title}
                </h3>
                <p className="text-primary-600 font-semibold mb-4">
                  Grades {program.grades}
                </p>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {program.description}
                </p>
                <ul className="space-y-2">
                  {program.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-600">
                      <ArrowRight className="h-4 w-4 text-primary-600 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Programs */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Special Programs
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Beyond academics, we offer specialized programs to develop well-rounded individuals.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {specialPrograms.map((program, index) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card group hover:scale-105 transition-transform duration-200"
              >
                <div className="flex items-start space-x-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full group-hover:bg-primary-600 group-hover:text-white transition-colors duration-200 flex-shrink-0">
                    <program.icon className="h-8 w-8" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {program.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {program.description}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {program.activities.map((activity, activityIndex) => (
                        <div key={activityIndex} className="flex items-center text-sm text-gray-600">
                          <ArrowRight className="h-3 w-3 text-primary-600 mr-1" />
                          {activity}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Extracurricular Activities */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Extracurricular Activities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore a wide range of activities that complement academic learning and foster personal growth.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {extracurricularActivities.map((category, index) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
                  {category.category}
                </h3>
                <ul className="space-y-2">
                  {category.activities.map((activity, activityIndex) => (
                    <li key={activityIndex} className="flex items-center text-gray-600">
                      <ArrowRight className="h-4 w-4 text-primary-600 mr-2" />
                      {activity}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Highlights */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Program Highlights
            </h2>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              What makes our programs unique and effective for student success.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <Users className="h-12 w-12 text-primary-200 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Small Class Sizes</h3>
              <p className="text-primary-100">
                Maximum 20 students per class ensuring personalized attention and better learning outcomes.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center"
            >
              <Clock className="h-12 w-12 text-primary-200 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Flexible Scheduling</h3>
              <p className="text-primary-100">
                Extended hours and after-school programs to accommodate diverse family schedules.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center"
            >
              <Award className="h-12 w-12 text-primary-200 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">College Preparation</h3>
              <p className="text-primary-100">
                Comprehensive college counseling and preparation programs starting from middle school.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Ready to Explore Our Programs?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Schedule a visit to learn more about our programs and see our facilities in person.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Schedule a Tour
              </button>
              <button className="btn-secondary">
                Download Brochure
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Programs 