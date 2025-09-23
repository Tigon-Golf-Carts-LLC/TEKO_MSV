import Breadcrumb from '@/components/Breadcrumb';
import { useSEO } from '@/hooks/use-seo';

export default function ReturnPolicy() {
  useSEO({
    title: "Return Policy",
    description: "Transparent vehicle return procedures and customer satisfaction guarantees for TEKO MSV fleet solutions with fair refund terms. Call 1-844-844-6638.",
    keywords: "return policy, TEKO MSV, vehicle returns, refunds, medium speed vehicles",
    canonical: "https://tekomsv.com/policies/return-policy",
    ogImage: "/teko-logo.png"
  });

  return (
    <div className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[
          { label: "Home", href: "/" },
          { label: "Policies", href: "/" },
          { label: "Return Policy" }
        ]} />
        
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">Return Policy</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 leading-relaxed mb-6">
            TEKO Medium Speed Vehicles is committed to customer satisfaction. Our return policy ensures fair 
            and transparent procedures for vehicle returns, exchanges, and refunds.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Return Eligibility</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Vehicles may be returned within 30 days of delivery, provided they meet our return conditions: 
            original condition, minimal usage (under 100 miles), all documentation included, and no damage 
            beyond normal wear and tear. Custom-configured vehicles may have additional restrictions.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Return Process</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            To initiate a return, contact our customer service team at 1-800-TEKO-MSV to obtain a Return 
            Authorization Number (RAN). Schedule an inspection appointment where our certified technicians 
            will evaluate the vehicle condition and process your return request within 48 hours.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Refund Policy</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Approved returns receive full refunds minus applicable restocking fees (10% for vehicles, 5% for parts). 
            Refunds are processed within 7-14 business days to the original payment method. Fleet purchases 
            over $50,000 may require additional processing time and executive approval.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Fleet Return Procedures</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Fleet returns involving multiple vehicles require advance coordination with our fleet management team. 
            Each vehicle must be individually inspected and documented. Bulk return discounts may apply for 
            fleets of 10 or more vehicles returned simultaneously due to contract termination.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Exchange Options</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Customers may exchange vehicles for different models within 15 days of delivery. Exchange requests 
            must specify the desired replacement model and configuration. Price differences will be calculated 
            and charged or refunded accordingly. Exchange processing typically takes 5-10 business days.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Warranty Considerations</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Returned vehicles under warranty retain their warranty status for future buyers. However, any 
            warranty claims made during the customer's ownership period will be noted in the vehicle's 
            service record. This does not affect return eligibility unless repairs exceed $1,000 in value.
          </p>
          
          <div className="bg-teko-blue bg-opacity-5 border border-teko-blue border-opacity-20 rounded-lg p-6 mt-8">
            <h3 className="text-lg font-semibold text-teko-blue mb-2">Important Notes</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• Return shipping costs are the responsibility of the customer</li>
              <li>• Damaged or modified vehicles may not be eligible for full refunds</li>
              <li>• Rental vehicles have separate return procedures outlined in rental agreements</li>
              <li>• Contact customer service for specific questions about your situation</li>
              <li>• Fleet management contracts may have different return terms</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
