import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  FileText, 
  Calendar, 
  DollarSign, 
  Users, 
  CheckCircle,
  ArrowRight,
  Clock,
  Award,
  Mail,
  Phone
} from 'lucide-react'

const Admissions = () => {
  const [activeStep, setActiveStep] = useState(1)

  const admissionSteps = [
    {
      step: 1,
      title: 'Inquiry & Information',
      description: 'Contact us to learn more about our programs and schedule a visit.',
      icon: Phone,
      details: ['Schedule a campus tour', 'Attend information session', 'Meet with admissions team']
    },
    {
      step: 2,
      title: 'Application Submission',
      description: 'Complete and submit the online application with required documents.',
      icon: FileText,
      details: ['Online application form', 'Academic records', 'Teacher recommendations', 'Student essay']
    },
    {
      step: 3,
      title: 'Assessment & Interview',
      description: 'Student assessment and family interview to ensure the best fit.',
      icon: Users,
      details: ['Academic assessment', 'Family interview', 'Student interview', 'Portfolio review']
    },
    {
      step: 4,
      title: 'Decision & Enrollment',
      description: 'Receive admission decision and complete enrollment process.',
      icon: CheckCircle,
      details: ['Admission decision', 'Financial aid review', 'Enrollment contract', 'Orientation']
    }
  ]

  const requirements = [
    {
      category: 'Elementary School (K-5)',
      items: [
        'Birth certificate',
        'Immunization records',
        'Previous school records (if applicable)',
        'Parent/Guardian interview',
        'Student readiness assessment'
      ]
    },
    {
      category: 'Middle School (6-8)',
      items: [
        'Birth certificate',
        'Immunization records',
        'Previous school transcripts',
        'Teacher recommendations (2)',
        'Student essay',
        'Academic assessment'
      ]
    },
    {
      category: 'High School (9-12)',
      items: [
        'Birth certificate',
        'Immunization records',
        'Previous school transcripts',
        'Teacher recommendations (3)',
        'Student essay',
        'Academic assessment',
        'Extracurricular activities list'
      ]
    }
  ]

  const tuitionInfo = [
    {
      grade: 'Elementary (K-5)',
      tuition: '$12,500',
      fees: '$1,200',
      total: '$13,700'
    },
    {
      grade: 'Middle School (6-8)',
      tuition: '$14,000',
      fees: '$1,500',
      total: '$15,500'
    },
    {
      grade: 'High School (9-12)',
      tuition: '$16,000',
      fees: '$1,800',
      total: '$17,800'
    }
  ]

  const deadlines = [
    {
      period: 'Early Decision',
      date: 'December 15, 2024',
      description: 'For families seeking early admission decision'
    },
    {
      period: 'Regular Decision',
      date: 'February 15, 2025',
      description: 'Standard application deadline'
    },
    {
      period: 'Rolling Admissions',
      date: 'Ongoing',
      description: 'Applications accepted based on availability'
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
              Admissions
            </h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto leading-relaxed">
              Join our community of learners and discover the difference that quality education makes. 
              We're here to guide you through every step of the admission process.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Application Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our streamlined admission process ensures a smooth experience for families.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {admissionSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`card text-center cursor-pointer transition-all duration-200 ${
                  activeStep === step.step ? 'ring-2 ring-primary-600 bg-primary-50' : 'hover:scale-105'
                }`}
                onClick={() => setActiveStep(step.step)}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-6">
                  <step.icon className="h-8 w-8" />
                </div>
                <div className="text-sm font-semibold text-primary-600 mb-2">
                  Step {step.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {step.description}
                </p>
                <ul className="text-left space-y-2">
                  {step.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-center text-sm text-gray-600">
                      <ArrowRight className="h-3 w-3 text-primary-600 mr-2" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Admission Requirements
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Required documents and materials for each grade level.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {requirements.map((requirement, index) => (
              <motion.div
                key={requirement.category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">
                  {requirement.category}
                </h3>
                <ul className="space-y-3">
                  {requirement.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start text-gray-600">
                      <CheckCircle className="h-5 w-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tuition & Fees */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tuition & Fees
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transparent pricing for quality education. Financial aid and payment plans available.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {tuitionInfo.map((info, index) => (
              <motion.div
                key={info.grade}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card text-center"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  {info.grade}
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Tuition:</span>
                    <span className="font-semibold text-gray-900">{info.tuition}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Fees:</span>
                    <span className="font-semibold text-gray-900">{info.fees}</span>
                  </div>
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold text-gray-900">Total:</span>
                      <span className="text-2xl font-bold text-primary-600">{info.total}</span>
                    </div>
                  </div>
                </div>
                <button className="btn-primary w-full mt-6">
                  Apply Now
                </button>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 text-center"
          >
            <div className="bg-primary-50 rounded-2xl p-8 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-primary-600 mb-4">
                Financial Aid Available
              </h3>
              <p className="text-gray-700 mb-6">
                We believe every child deserves quality education. Need-based financial aid and merit scholarships 
                are available to qualified families. Contact our admissions office to learn more.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="btn-primary">
                  Apply for Financial Aid
                </button>
                <button className="btn-secondary">
                  Schedule Consultation
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Deadlines */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Important Deadlines
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Mark your calendar with these key dates for the upcoming academic year.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {deadlines.map((deadline, index) => (
              <motion.div
                key={deadline.period}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card text-center"
              >
                <Calendar className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {deadline.period}
                </h3>
                <div className="text-2xl font-bold text-primary-600 mb-4">
                  {deadline.date}
                </div>
                <p className="text-gray-600">
                  {deadline.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Begin Your Journey?
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Start your application today and take the first step toward academic excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
                Start Application
              </button>
              <button className="btn-secondary bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-600">
                Schedule a Visit
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Questions About Admissions?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Our admissions team is here to help you navigate the application process 
                and answer any questions you may have.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Mail className="h-6 w-6 text-primary-600" />
                  <span className="text-gray-600">admissions@excellenceacademy.edu</span>
                </div>
                <div className="flex items-center space-x-4">
                  <Phone className="h-6 w-6 text-primary-600" />
                  <span className="text-gray-600">(555) 123-4567 ext. 101</span>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gray-50 rounded-2xl p-8"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Office Hours
              </h3>
              <div className="space-y-2 text-gray-600">
                <div className="flex justify-between">
                  <span>Monday - Friday:</span>
                  <span>8:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday:</span>
                  <span>9:00 AM - 12:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday:</span>
                  <span>Closed</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Admissions
