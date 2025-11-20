import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="mb-4">
              <h3 className="text-2xl font-bold text-gray-900">
                <span className="text-blue-600">Parisara</span>{' '}
                <span className="text-gray-800">Associates</span>
              </h3>
            </div>
            <p className="text-gray-600 mb-6 max-w-md">
              Empowering Industries Through Expert Sourcing Consultancy. 
              Bridging manufacturers and markets with specialized expertise 
              in iron and steel, copper, ceramics, and silicone-based equipment.
            </p>
          </div>

          {/* Contact Information */}
          <div className="col-span-1">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div>
                <p className="text-gray-600 text-sm font-medium">Email</p>
                <a 
                  href="mailto:managing.director@parisara.in"
                  className="text-blue-600 hover:text-blue-800 transition-colors duration-200"
                >
                  managing.director@parisara.in
                </a>
              </div>
              <div>
                <p className="text-gray-600 text-sm font-medium">Address</p>
                <p className="text-gray-800 text-sm">
                  Malleshwaram<br />
                  Bengaluru, Karnataka 560003<br />
                  India
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Copyright */}
            <div className="text-gray-600 text-sm">
              © {currentYear} Parisara Associates. All rights reserved.
            </div>

            {/* Footer Links */}
            <div className="mt-4 md:mt-0">
              <nav className="flex space-x-6">
                <Link 
                  href="/privacy" 
                  className="text-gray-600 hover:text-blue-600 text-sm transition-colors duration-200"
                >
                  Privacy Policy
                </Link>
                <Link 
                  href="/terms" 
                  className="text-gray-600 hover:text-blue-600 text-sm transition-colors duration-200"
                >
                  Terms of Service
                </Link>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}