import Breadcrumb from '@/components/Breadcrumb';
import { useSEO } from '@/hooks/use-seo';

export default function StoragePolicy() {
  useSEO({
    title: "Storage Policy",
    description: "Secure vehicle storage solutions with climate-controlled facilities and 24/7 monitoring for TEKO MSV fleet protection. Call 1-844-844-6638.",
    keywords: "storage policy, vehicle storage, fleet storage, TEKO MSV, secure storage",
    canonical: "https://tekomsv.com/service-policies/storage-policy",
    ogImage: "/teko-logo.png"
  });

  return (
    <div className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[
          { label: "Home", href: "/" },
          { label: "Service Policies", href: "/" },
          { label: "Storage Policy" }
        ]} />
        
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">Storage Policy</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 leading-relaxed mb-6">
            TEKO Medium Speed Vehicles provides secure storage solutions for customer vehicles, fleet overflow, 
            and seasonal storage needs. Our storage facilities maintain the highest standards of security and 
            environmental protection for your valuable assets.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Storage Facilities</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Our storage facilities feature climate-controlled environments to protect vehicles from weather extremes, 
            24/7 security monitoring with video surveillance, controlled access with individual client codes, 
            fire suppression systems and emergency response protocols, and regular facility maintenance and cleaning. 
            All facilities are located in secure industrial zones with restricted access.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Storage Options</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            We offer indoor storage for premium protection, covered outdoor storage for weather protection, 
            open-air storage for cost-effective solutions, and dedicated fleet storage areas for large collections. 
            Climate-controlled storage is recommended for long-term storage exceeding 6 months or for vehicles 
            with sensitive electronic components.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Storage Preparation</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Vehicles entering storage undergo comprehensive preparation including fluid level checks and 
            maintenance services, battery maintenance and conditioning, tire pressure monitoring, 
            protective covering application, and complete documentation of pre-storage condition. 
            Our technicians ensure vehicles are properly prepared to maintain optimal condition during storage.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Access and Retrieval</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Customers can access stored vehicles during business hours with 24-hour advance notice. 
            Emergency access is available outside business hours for critical needs. Vehicle retrieval 
            includes pre-delivery inspection and any necessary maintenance to ensure operational readiness. 
            Scheduled access appointments help minimize wait times and ensure staff availability.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Storage Maintenance Services</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Optional maintenance services include monthly vehicle inspections, battery charging and replacement, 
            fluid system maintenance, tire rotation and pressure adjustment, and cleaning services. 
            Preventive maintenance during storage helps ensure vehicles remain in excellent condition 
            and are ready for immediate use upon retrieval.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Insurance and Liability</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            TEKO MSV maintains comprehensive facility insurance covering fire, theft, and natural disasters. 
            However, customers are encouraged to maintain their own vehicle insurance during storage periods. 
            We are not liable for pre-existing vehicle conditions or damage resulting from acts of nature 
            beyond our control. All storage agreements include detailed liability terms and coverage limitations.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Pricing and Payment</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Storage rates vary by facility type, location, and included services. Monthly rates range from 
            $150-500 depending on storage type and vehicle size. Long-term storage contracts receive 
            discounted rates. Payment is due monthly in advance, and late payments may result in 
            access restrictions. Fleet storage arrangements have customized pricing based on quantity and duration.
          </p>
          
          <div className="bg-teko-gray bg-opacity-5 border border-teko-gray border-opacity-20 rounded-lg p-6 mt-8">
            <h3 className="text-lg font-semibold text-teko-gray mb-2">Storage Requirements</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• Vehicles must be in operational condition upon storage entry</li>
              <li>• All personal items must be removed before storage</li>
              <li>• Fuel tanks should be filled for long-term storage</li>
              <li>• Valid registration and insurance required</li>
              <li>• Storage agreement must be signed before vehicle acceptance</li>
              <li>• Regular communication required for extended storage periods</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
