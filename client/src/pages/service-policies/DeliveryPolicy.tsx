import Breadcrumb from '@/components/Breadcrumb';
import { useSEO } from '@/hooks/use-seo';

export default function DeliveryPolicy() {
  useSEO({
    title: "Delivery Policy",
    description: "Comprehensive delivery services with safe, timely transportation for TEKO MSV medium speed vehicles and fleet deployments. Call 1-844-844-6638.",
    keywords: "delivery policy, shipping, TEKO MSV, vehicle delivery, fleet logistics",
    canonical: "https://tekomsv.com/service-policies/delivery-policy",
    ogImage: "/teko-logo.png"
  });

  return (
    <div className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[
          { label: "Home", href: "/" },
          { label: "Service Policies", href: "/" },
          { label: "Delivery Policy" }
        ]} />
        
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">Delivery Policy</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 leading-relaxed mb-6">
            TEKO Medium Speed Vehicles provides comprehensive delivery services for all vehicle purchases and fleet deployments. 
            Our delivery policy ensures safe, timely, and professional transportation of your medium speed vehicles.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Delivery Options</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            We offer multiple delivery options including standard ground transportation for local and regional deliveries, 
            expedited shipping for urgent requirements, white-glove delivery service with setup and training, and 
            fleet deployment coordination for large orders. Custom delivery arrangements can be made for specialized requirements.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Delivery Timelines</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Standard delivery takes 5-10 business days within the continental United States. Expedited delivery 
            is available in 2-3 business days for an additional fee. Fleet orders require 2-4 weeks depending on 
            quantity and customization requirements. International deliveries are coordinated on a case-by-case basis.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Delivery Areas</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            TEKO MSV delivers throughout the continental United States, with specialized logistics for Alaska and Hawaii. 
            International shipping is available to select countries with established trade agreements. Remote or 
            difficult-to-access locations may require additional coordination and fees. Island deliveries require 
            special arrangements and extended timelines.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Fleet Deployment Services</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            For fleet orders of 10 or more vehicles, we provide comprehensive deployment services including 
            coordinated delivery scheduling, on-site setup and configuration, operator training sessions, 
            and initial maintenance consultations. Our fleet specialists ensure smooth integration with 
            your existing operations and provide ongoing support during the transition period.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Delivery Preparation</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            All vehicles undergo comprehensive pre-delivery inspection including safety system verification, 
            performance testing, cleaning and detailing, documentation package preparation, and quality assurance 
            certification. Custom configurations are tested and validated before shipment to ensure specifications 
            are met exactly as ordered.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Delivery Tracking</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Customers receive real-time tracking information via email and SMS notifications. Our delivery tracking 
            system provides estimated arrival times, route updates, and delivery confirmation. For fleet orders, 
            dedicated account managers provide personalized updates and coordinate with customer logistics teams.
          </p>
          
          <div className="bg-teko-orange bg-opacity-5 border border-teko-orange border-opacity-20 rounded-lg p-6 mt-8">
            <h3 className="text-lg font-semibold text-teko-orange mb-2">Delivery Requirements</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• Delivery address must be accessible to transport vehicles</li>
              <li>• Recipient must be present for delivery acceptance and inspection</li>
              <li>• Valid ID required for delivery confirmation</li>
              <li>• Delivery may be rescheduled due to weather or road conditions</li>
              <li>• Additional fees apply for failed delivery attempts</li>
              <li>• Commercial addresses may require special delivery arrangements</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
