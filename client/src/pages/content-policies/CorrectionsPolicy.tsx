import Breadcrumb from '@/components/Breadcrumb';
import { useSEO } from '@/hooks/use-seo';

export default function CorrectionsPolicy() {
  useSEO({
    title: "Corrections Policy | TEKO Medium Speed Vehicles",
    description: "TEKO MSV corrections policy detailing procedures for identifying, reporting, and correcting errors in published content and documentation.",
    keywords: "corrections policy, error reporting, content accuracy, TEKO MSV, documentation",
    canonical: "https://tekomsv.com/content-policies/corrections-policy"
  });

  return (
    <div className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[
          { label: "Home", href: "/" },
          { label: "Content Policies", href: "/" },
          { label: "Corrections Policy" }
        ]} />
        
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">Corrections Policy</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 leading-relaxed mb-6">
            TEKO Medium Speed Vehicles is committed to maintaining accurate and reliable information across all 
            published materials. Our corrections policy establishes procedures for identifying, reporting, and 
            correcting errors to ensure customers receive the most accurate and current information.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Error Identification</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Errors may be identified through internal quality reviews, customer reports, field feedback from 
            technicians and operators, regulatory compliance audits, and automated content monitoring systems. 
            We encourage all stakeholders to report potential errors immediately to prevent misinformation 
            and ensure customer safety and satisfaction.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Correction Priorities</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Corrections are prioritized based on impact and urgency: safety-related errors receive immediate 
            attention with 2-hour correction timeline, technical specification errors are corrected within 
            24 hours, pricing and availability errors are updated within 4 hours during business hours, 
            and general content errors are addressed within 72 hours. Critical errors trigger customer 
            notification procedures.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Correction Process</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Our systematic correction process includes error verification by subject matter experts, 
            impact assessment to determine affected customers and materials, correction implementation 
            across all relevant channels, customer notification when necessary, and documentation of 
            the correction for quality improvement purposes. All corrections are tracked and reviewed 
            for process improvement opportunities.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Customer Notification</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Customers are notified of significant corrections through multiple channels including direct 
            email to affected customers, website announcements for public corrections, social media 
            updates for widespread issues, and phone calls for critical safety-related corrections. 
            Fleet customers receive dedicated communication through their account managers to ensure 
            proper understanding and implementation of corrections.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Technical Documentation Corrections</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Technical documentation corrections follow enhanced procedures including engineering review 
            and approval, field testing validation when applicable, regulatory compliance verification, 
            version control updates with clear revision tracking, and distribution to all affected 
            parties including dealers, service centers, and customers. Critical technical corrections 
            may require field service bulletins or recall notices.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Prevention Measures</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Proactive error prevention includes enhanced review processes for new content, regular 
            accuracy audits of existing materials, staff training on quality standards, customer 
            feedback integration into quality processes, and technology solutions for automated 
            error detection. Continuous improvement efforts focus on identifying and addressing 
            root causes of recurring errors.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Correction Records</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            All corrections are documented in a central database including original error description, 
            correction details and implementation date, affected materials and customers, root cause 
            analysis when applicable, and preventive measures implemented. This database supports 
            trend analysis and quality improvement initiatives to reduce future errors and enhance 
            overall content quality.
          </p>
          
          <div className="bg-teko-navy bg-opacity-5 border border-teko-navy border-opacity-20 rounded-lg p-6 mt-8">
            <h3 className="text-lg font-semibold text-teko-navy mb-2">Reporting Errors</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• Email corrections to: corrections@tekomsv.com</li>
              <li>• Include specific document or page reference</li>
              <li>• Describe the error clearly and provide correct information if known</li>
              <li>• Safety-related errors should be reported immediately by phone</li>
              <li>• Provide contact information for follow-up questions</li>
              <li>• All error reports are acknowledged within 24 hours</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
