import { Shield, Users, Award, Heart } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About Gold Flow</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Your trusted partner for quality hardware and electrical supplies since 2010
        </p>
      </div>

      {/* Story Section */}
      <div className="mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Gold Flow was founded with a simple mission: to provide professionals and DIY enthusiasts
              with high-quality hardware and electrical supplies at competitive prices. What started as
              a small local store has grown into a trusted name in the industry.
            </p>
            <p className="text-gray-700 mb-4 leading-relaxed">
              We understand that quality matters when it comes to electrical work and hardware projects.
              That&apos;s why we carefully select every product in our inventory, ensuring it meets our
              strict quality standards and industry regulations.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Today, we serve thousands of customers nationwide, from professional electricians to
              homeowners tackling their first DIY project. Our commitment to quality, service, and
              customer satisfaction remains as strong as ever.
            </p>
          </div>
          <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center">
            <span className="text-gray-400 text-lg">Company Image</span>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8 text-primary-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Quality</h3>
            <p className="text-gray-600">
              We never compromise on quality. Every product is tested and verified.
            </p>
          </div>
          <div className="text-center">
            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-primary-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Service</h3>
            <p className="text-gray-600">
              Our expert team is always ready to help you find the right products.
            </p>
          </div>
          <div className="text-center">
            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="h-8 w-8 text-primary-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Excellence</h3>
            <p className="text-gray-600">
              We strive for excellence in everything we do, from product selection to customer service.
            </p>
          </div>
          <div className="text-center">
            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="h-8 w-8 text-primary-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Integrity</h3>
            <p className="text-gray-600">
              Honest, transparent, and ethical business practices guide all our operations.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-primary-600 text-white rounded-lg p-12 text-center">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="text-4xl font-bold mb-2">10+</div>
            <div className="text-primary-100">Years in Business</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">50K+</div>
            <div className="text-primary-100">Happy Customers</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">1000+</div>
            <div className="text-primary-100">Products Available</div>
          </div>
        </div>
      </div>
    </div>
  )
}

