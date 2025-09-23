import Breadcrumb from '@/components/Breadcrumb';
import { useSEO } from '@/hooks/use-seo';

export default function TermsConditions() {
  useSEO({
    title: "Terms & Conditions",
    description: "Clear terms and conditions for TEKO MSV services with transparent user responsibilities and service guidelines for your protection. Call 1-844-844-6638.",
    keywords: "terms conditions, TEKO MSV, medium speed vehicles, legal terms",
    canonical: "https://tekomsv.com/policies/terms-conditions",
    ogImage: "/teko-logo.png"
  });

  return (
    <div className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[
          { label: "Home", href: "/" },
          { label: "Policies", href: "/" },
          { label: "Terms & Conditions" }
        ]} />
        
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">Terms & Conditions</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 leading-relaxed mb-6">
            Welcome to TEKO Medium Speed Vehicles (TEKO MSV). These Terms and Conditions govern your use of our website 
            and services. By accessing or using our services, you agree to be bound by these terms.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">1. Acceptance of Terms</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            By accessing and using the TEKO MSV website and services, you accept and agree to be bound by the terms 
            and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">2. Services Description</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            TEKO Medium Speed Vehicles provides professional fleet solutions, vehicle rental services, and related 
            automotive services. Our medium speed vehicles are designed for commercial, industrial, and institutional use.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">3. User Responsibilities</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Users are responsible for maintaining the confidentiality of their account information, using services 
            in compliance with applicable laws, and ensuring proper use of rented or purchased vehicles according 
            to manufacturer specifications and safety guidelines.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">4. Intellectual Property</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            All content, trademarks, and intellectual property on this website are owned by TEKO MSV or licensed 
            for use. Users may not reproduce, distribute, or create derivative works without express written permission.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">5. Limitation of Liability</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            TEKO MSV shall not be liable for any indirect, incidental, special, consequential, or punitive damages 
            resulting from your use of our services, except as required by applicable law.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">6. Vehicle Operation and Safety</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            All operators of TEKO medium speed vehicles must possess valid licenses appropriate for the vehicle type, 
            comply with local traffic regulations, and maintain vehicles according to our maintenance schedules. 
            Safety equipment must be used at all times as specified in vehicle documentation.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">7. Fleet Management Services</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Our fleet management services include vehicle tracking, maintenance scheduling, and performance monitoring. 
            Clients agree to allow TEKO MSV to collect operational data for service improvement and safety purposes. 
            All data is handled according to our Privacy Policy.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">8. Modifications to Terms</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            TEKO MSV reserves the right to modify these Terms and Conditions at any time. Users will be notified 
            of material changes via email or website notice. Continued use of services after modification constitutes 
            acceptance of the new terms.
          </p>
          
          <div className="bg-gray-50 rounded-lg p-6 mt-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Contact Information</h3>
            <p className="text-gray-600">
              For questions about these Terms & Conditions, please contact TEKO MSV customer service.
              <br />Email: legal@tekomsv.com | Phone: (555) 123-4567
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
