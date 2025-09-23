import Breadcrumb from '@/components/Breadcrumb';
import { useSEO } from '@/hooks/use-seo';

export default function PrivacyPolicy() {
  useSEO({
    title: "Privacy Policy",
    description: "Comprehensive privacy protection and data security measures for TEKO MSV customers with transparent information handling policies. Call 1-844-844-6638.",
    keywords: "privacy policy, data protection, TEKO MSV, personal information, data security",
    canonical: "https://tekomsv.com/policies/privacy-policy",
    ogImage: "/teko-logo.png"
  });

  return (
    <div className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[
          { label: "Home", href: "/" },
          { label: "Policies", href: "/" },
          { label: "Privacy Policy" }
        ]} />
        
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 leading-relaxed mb-6">
            TEKO Medium Speed Vehicles respects your privacy and is committed to protecting your personal information. 
            This Privacy Policy explains how we collect, use, and safeguard your data when you use our services.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Information We Collect</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            We collect information you provide directly (contact details, payment information, vehicle preferences), 
            automatically through website usage (IP addresses, browser information, cookies), and from third parties 
            (credit reporting agencies for financing applications, fleet management partners).
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">How We Use Your Information</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Your information is used to provide and improve our services, process transactions, communicate with you 
            about your account and services, comply with legal obligations, conduct fleet performance analysis, 
            and enhance website functionality and user experience through analytics.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Information Sharing</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            We do not sell personal information to third parties. We may share information with authorized service providers, 
            business partners (for financing or insurance), fleet management contractors, and as required by law or to 
            protect our rights and safety. All third-party partners are bound by confidentiality agreements.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Data Security</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            We implement industry-standard security measures including encryption of sensitive data, secure servers 
            with regular security audits, employee training on data protection, multi-factor authentication for 
            administrative access, and regular security penetration testing by certified third parties.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Fleet Data Management</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            For fleet management services, we collect vehicle performance data, location information for fleet tracking, 
            maintenance records, and driver behavior analytics. This data is used to optimize fleet performance, 
            ensure safety compliance, and provide detailed reporting to fleet managers. Individual driver data 
            is anonymized unless required for safety or legal purposes.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Cookie Policy</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Our website uses cookies to enhance user experience, remember preferences, analyze website traffic, 
            and provide personalized content. You can control cookie settings through your browser preferences. 
            Essential cookies are required for basic website functionality and cannot be disabled.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Data Retention</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            We retain personal information for as long as necessary to provide services, comply with legal obligations, 
            resolve disputes, and enforce agreements. Customer account data is retained for 7 years after account closure. 
            Fleet performance data may be retained longer for historical analysis and safety compliance.
          </p>
          
          <div className="bg-gray-50 rounded-lg p-6 mt-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Your Rights</h3>
            <p className="text-gray-600">
              You have the right to access, correct, delete, or transfer your personal information. You may also 
              opt-out of marketing communications and request information about data sharing practices. 
              Contact our privacy team at privacy@tekomsv.com to exercise these rights or for privacy-related questions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
