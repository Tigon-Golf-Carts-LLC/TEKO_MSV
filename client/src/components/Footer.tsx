import { Link } from 'wouter';
import { ExternalLink, Linkedin, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  const TekoLogo = () => (
    <div className="flex items-center space-x-2">
      <span className="text-2xl font-bold text-white">TEKO</span>
      <span className="text-2xl font-bold text-teko-orange">MSV</span>
    </div>
  );

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <TekoLogo />
            <p className="text-gray-400 mb-6 mt-4">
              Professional medium speed vehicle solutions for modern businesses. 
              Innovation, reliability, and excellence in fleet management.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-teko-orange transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-teko-orange transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-teko-orange transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          {/* Policies Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">General Policies</h3>
            <ul className="space-y-2">
              <li><Link href="/policies/terms-conditions" className="text-gray-400 hover:text-white transition-colors">Terms & Conditions</Link></li>
              <li><Link href="/policies/return-policy" className="text-gray-400 hover:text-white transition-colors">Return Policy</Link></li>
              <li><Link href="/policies/privacy-policy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
            
            <h3 className="text-lg font-semibold mb-4 mt-6">Service Policies</h3>
            <ul className="space-y-2">
              <li><Link href="/service-policies/delivery-policy" className="text-gray-400 hover:text-white transition-colors">Delivery Policy</Link></li>
              <li><Link href="/service-policies/rental-policy" className="text-gray-400 hover:text-white transition-colors">Rental Policy</Link></li>
              <li><Link href="/service-policies/storage-policy" className="text-gray-400 hover:text-white transition-colors">Storage Policy</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Content Policies</h3>
            <ul className="space-y-2">
              <li><Link href="/content-policies/publishing-policy" className="text-gray-400 hover:text-white transition-colors">Publishing Policy</Link></li>
              <li><Link href="/content-policies/feedback-policy" className="text-gray-400 hover:text-white transition-colors">Feedback Policy</Link></li>
              <li><Link href="/content-policies/corrections-policy" className="text-gray-400 hover:text-white transition-colors">Corrections Policy</Link></li>
            </ul>
            
            <h3 className="text-lg font-semibold mb-4 mt-6">Work Policies</h3>
            <ul className="space-y-2">
              <li><Link href="/work-policies/diversity-policy" className="text-gray-400 hover:text-white transition-colors">Diversity Policy</Link></li>
              <li><Link href="/work-policies/ethics-policy" className="text-gray-400 hover:text-white transition-colors">Ethics Policy</Link></li>
              <li><Link href="/work-policies/staffing-report" className="text-gray-400 hover:text-white transition-colors">Staffing Report</Link></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-3 text-gray-400">
              <p>info@tekomsv.com</p>
              <p>1-800-TEKO-MSV</p>
              <p>Monday - Friday<br />8:00 AM - 6:00 PM EST</p>
            </div>
            
            <div className="mt-6">
              <a href="https://tigongolfcarts.com/inventory" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="inline-flex items-center text-teko-orange hover:text-orange-400 transition-colors">
                <span className="mr-2">Current MSV Options</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 TEKO Medium Speed Vehicles. All rights reserved. | 
            <span className="text-teko-orange ml-1">Professional MSV Solutions Coming Soon</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
