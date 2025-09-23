import Breadcrumb from '@/components/Breadcrumb';
import { useSEO } from '@/hooks/use-seo';

export default function PublishingPolicy() {
  useSEO({
    title: "Publishing Policy",
    description: "Professional content creation and quality standards for all TEKO MSV communications with rigorous approval processes. Call 1-844-844-6638.",
    keywords: "publishing policy, content standards, TEKO MSV, communication guidelines",
    canonical: "https://tekomsv.com/content-policies/publishing-policy",
    ogImage: "/teko-logo.png"
  });

  return (
    <div className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[
          { label: "Home", href: "/" },
          { label: "Content Policies", href: "/" },
          { label: "Publishing Policy" }
        ]} />
        
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">Publishing Policy</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 leading-relaxed mb-6">
            TEKO Medium Speed Vehicles maintains high standards for all published content, ensuring accuracy, 
            professionalism, and consistency across all communication channels. This policy governs content 
            creation, review, and publication processes for all company materials.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Content Standards</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            All published content must meet TEKO MSV quality standards including technical accuracy verified 
            by subject matter experts, professional tone and language appropriate for business communications, 
            brand consistency in messaging and visual presentation, and compliance with industry regulations 
            and safety standards. Content must be original or properly attributed to external sources.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Approval Process</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            All content follows a structured approval process beginning with author creation and initial review, 
            followed by technical review for accuracy and compliance, editorial review for style and consistency, 
            legal review for regulatory compliance and liability considerations, and final approval by designated 
            publishing authorities. Emergency publications may follow expedited approval procedures.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Technical Documentation</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Technical publications including user manuals, maintenance guides, and safety documentation require 
            additional validation including field testing verification, engineering team approval, safety 
            compliance certification, and version control management. All technical documents must include 
            revision histories and effective dates for proper version tracking.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Digital Content Management</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Digital content including website updates, social media posts, and online marketing materials 
            follows specific guidelines for SEO optimization, accessibility compliance, mobile responsiveness, 
            and cross-platform compatibility. All digital content must be tested across multiple devices 
            and browsers before publication to ensure consistent user experience.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Content Retention and Archival</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Published content is retained according to established schedules with technical documentation 
            maintained for minimum 10 years, marketing materials retained for 3 years after campaign end, 
            safety communications preserved permanently, and legal documents archived per regulatory requirements. 
            Digital archives include metadata for searchability and version control.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">External Publications</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Employees representing TEKO MSV in external publications, conferences, or media appearances 
            must receive prior approval from corporate communications. All external content must align 
            with company messaging and brand guidelines. Press releases and official statements require 
            executive approval before distribution to media outlets or industry publications.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Quality Assurance</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Regular quality audits evaluate published content for accuracy, relevance, and brand compliance. 
            Customer feedback and usage analytics inform content improvement initiatives. Outdated or 
            inaccurate content is promptly updated or removed. Performance metrics track content effectiveness 
            and customer engagement to guide future publishing decisions.
          </p>
          
          <div className="bg-teko-blue bg-opacity-5 border border-teko-blue border-opacity-20 rounded-lg p-6 mt-8">
            <h3 className="text-lg font-semibold text-teko-blue mb-2">Publishing Guidelines</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• All content must align with TEKO MSV brand values and messaging</li>
              <li>• Technical accuracy is verified by qualified personnel</li>
              <li>• Publication schedules allow adequate time for review processes</li>
              <li>• Emergency publications require executive authorization</li>
              <li>• Content accessibility standards must be met for all materials</li>
              <li>• Regular training ensures team adherence to publishing standards</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
