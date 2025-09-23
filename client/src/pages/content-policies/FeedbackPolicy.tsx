import Breadcrumb from '@/components/Breadcrumb';
import { useSEO } from '@/hooks/use-seo';

export default function FeedbackPolicy() {
  useSEO({
    title: "Feedback Policy",
    description: "Comprehensive customer feedback collection and response system for continuous service improvement at TEKO MSV. Call 1-844-844-6638.",
    keywords: "feedback policy, customer feedback, TEKO MSV, service improvement, customer service",
    canonical: "https://tekomsv.com/content-policies/feedback-policy",
    ogImage: "/teko-logo.png"
  });

  return (
    <div className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[
          { label: "Home", href: "/" },
          { label: "Content Policies", href: "/" },
          { label: "Feedback Policy" }
        ]} />
        
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">Feedback Policy</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 leading-relaxed mb-6">
            TEKO Medium Speed Vehicles values customer feedback as essential for continuous improvement. 
            Our feedback policy ensures all customer input is collected, processed, and acted upon systematically 
            to enhance our products, services, and customer experience.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Feedback Collection Methods</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            We collect feedback through multiple channels including post-service surveys, online feedback forms, 
            direct customer communication via phone or email, social media monitoring, fleet performance reviews, 
            and annual customer satisfaction surveys. Each channel is monitored daily to ensure prompt response 
            to customer concerns and suggestions for improvement.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Response Timeframes</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            All feedback receives acknowledgment within 24 hours of receipt. Simple inquiries are resolved 
            within 48 hours, while complex issues requiring investigation receive updates every 72 hours 
            until resolution. Emergency safety-related feedback is prioritized and addressed immediately 
            with executive team notification. Fleet customers receive dedicated account manager response.
          </p>
          
          <h2 className="text-2xl font-semibent text-gray-900 mt-8 mb-4">Feedback Categories</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Feedback is categorized into service quality comments, product performance reports, safety concerns 
            requiring immediate attention, billing and administrative issues, feature requests and suggestions, 
            and general customer experience feedback. Each category follows specific routing and response 
            protocols to ensure appropriate expertise and authority levels handle the feedback.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Quality Improvement Process</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Customer feedback drives continuous improvement through monthly trend analysis identifying common 
            issues, quarterly cross-functional team reviews, integration with product development planning, 
            service process refinements, and staff training updates. Significant trends are escalated to 
            executive leadership for strategic response and resource allocation decisions.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Anonymous Feedback</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Anonymous feedback is welcomed and protected through secure submission systems that do not 
            track personal information, confidential processing by trained staff, and protection from 
            retaliation for honest feedback. While anonymous feedback limits our ability to provide 
            direct responses, all anonymous input is valued and incorporated into improvement initiatives.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Feedback Integration</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Customer feedback is integrated into business operations through product development roadmaps, 
            service enhancement projects, training curriculum updates, policy revisions, and strategic 
            planning processes. Regular reports to executive leadership highlight customer insights and 
            recommended actions to maintain TEKO MSV's position as an industry leader.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Feedback Follow-up</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            When feedback leads to improvements or changes, we follow up with relevant customers to 
            communicate the actions taken. This includes individual responses for specific issues, 
            general communications about service enhancements, and invitations to experience improved 
            services. Customer satisfaction is verified through follow-up surveys after issue resolution.
          </p>
          
          <div className="bg-teko-orange bg-opacity-5 border border-teko-orange border-opacity-20 rounded-lg p-6 mt-8">
            <h3 className="text-lg font-semibold text-teko-orange mb-2">Feedback Channels</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• Email: feedback@tekomsv.com for general feedback</li>
              <li>• Phone: 1-800-TEKO-MSV for immediate concerns</li>
              <li>• Online forms: Available on our website for structured feedback</li>
              <li>• Fleet managers: Direct contact for fleet-specific feedback</li>
              <li>• Social media: Monitored for public feedback and concerns</li>
              <li>• Customer surveys: Regular opportunities for structured input</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
