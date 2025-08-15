import Breadcrumb from '@/components/Breadcrumb';
import { useSEO } from '@/hooks/use-seo';

export default function RentalPolicy() {
  useSEO({
    title: "Rental Policy | TEKO Medium Speed Vehicles",
    description: "TEKO MSV rental policy outlining rental terms, requirements, pricing, and conditions for medium speed vehicle rentals.",
    keywords: "rental policy, vehicle rental, TEKO MSV, fleet rental, medium speed vehicles",
    canonical: "https://tekomsv.com/service-policies/rental-policy"
  });

  return (
    <div className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[
          { label: "Home", href: "/" },
          { label: "Service Policies", href: "/" },
          { label: "Rental Policy" }
        ]} />
        
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">Rental Policy</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 leading-relaxed mb-6">
            TEKO Medium Speed Vehicles offers flexible rental solutions for short-term and long-term fleet needs. 
            Our rental policy provides clear terms and conditions to ensure a smooth rental experience for all customers.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Rental Requirements</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Renters must be 21 years or older with a valid driver's license appropriate for medium speed vehicles. 
            Commercial insurance coverage is required for business use. A security deposit equal to one month's 
            rental fee is required at contract signing. Credit approval may be necessary for extended rental periods.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Rental Periods</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            We offer flexible rental periods from daily to multi-year contracts. Daily rentals include 8-hour usage, 
            weekly rentals provide full 7-day access, monthly contracts offer the best value for extended use, and 
            long-term leases (12+ months) include maintenance and support services. Custom rental periods can be 
            arranged for special projects or seasonal needs.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Pricing Structure</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Rental rates vary by vehicle type, rental duration, and included services. Daily rates start at $150-300 
            depending on vehicle model. Weekly and monthly rentals receive progressive discounts. Fleet rentals 
            of 5+ vehicles qualify for additional discounts. All rates include basic maintenance and 24/7 support.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Vehicle Condition and Maintenance</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            All rental vehicles are delivered in excellent working condition with full documentation. Renters are 
            responsible for daily inspections, routine maintenance as outlined in the operator manual, and immediate 
            reporting of any issues or damage. TEKO MSV provides 24/7 maintenance support and emergency service calls.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Insurance and Liability</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Renters must maintain comprehensive insurance coverage naming TEKO MSV as additional insured. 
            Minimum coverage requirements include $1 million general liability and full replacement value coverage. 
            Proof of insurance must be provided before vehicle delivery. Optional insurance packages are available 
            through our approved partners for customers without existing coverage.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Return Procedures</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Vehicles must be returned clean and in the same condition as received. Return inspections document 
            any changes in vehicle condition. Normal wear and tear is expected and acceptable. Excessive wear, 
            damage, or missing equipment will result in charges. End-of-rental cleaning fees apply if vehicles 
            are returned excessively dirty.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Extension and Early Termination</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Rental extensions are subject to vehicle availability and must be requested 48 hours in advance. 
            Early termination is permitted with 30-day notice for monthly contracts. Deposits are refundable 
            minus any applicable charges. Fleet contracts may have different termination terms based on 
            the specific agreement and vehicle quantities involved.
          </p>
          
          <div className="bg-teko-blue bg-opacity-5 border border-teko-blue border-opacity-20 rounded-lg p-6 mt-8">
            <h3 className="text-lg font-semibold text-teko-blue mb-2">Rental Guidelines</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• Vehicles must be operated only by authorized personnel</li>
              <li>• Usage restrictions apply based on vehicle specifications</li>
              <li>• Modifications to rental vehicles are strictly prohibited</li>
              <li>• All operators must complete safety orientation</li>
              <li>• Emergency contact information must be provided</li>
              <li>• Regular usage reports may be required for fleet rentals</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
