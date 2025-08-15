import Breadcrumb from '@/components/Breadcrumb';
import { useSEO } from '@/hooks/use-seo';

export default function EthicsPolicy() {
  useSEO({
    title: "Ethics Policy | TEKO Medium Speed Vehicles",
    description: "TEKO MSV ethics policy outlining business conduct standards, compliance requirements, and ethical guidelines for all employees and partners.",
    keywords: "ethics policy, business conduct, compliance, TEKO MSV, professional standards",
    canonical: "https://tekomsv.com/work-policies/ethics-policy"
  });

  return (
    <div className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[
          { label: "Home", href: "/" },
          { label: "Work Policies", href: "/" },
          { label: "Ethics Policy" }
        ]} />
        
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">Ethics Policy</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 leading-relaxed mb-6">
            TEKO Medium Speed Vehicles is committed to conducting business with the highest ethical standards 
            and integrity. Our ethics policy establishes clear guidelines for professional conduct, compliance 
            requirements, and decision-making principles that guide all employees, contractors, and business partners.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Core Ethical Principles</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Our ethical foundation is built on integrity in all business dealings and communications, 
            respect for all individuals regardless of position or background, accountability for actions 
            and decisions at every level, transparency in operations and financial reporting, and 
            commitment to legal compliance and regulatory adherence. These principles guide every aspect 
            of our operations and define our corporate character.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Business Conduct Standards</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            All TEKO MSV personnel must adhere to strict business conduct standards including honest 
            and accurate financial reporting, fair dealing with customers, suppliers, and competitors, 
            protection of confidential information and trade secrets, appropriate use of company resources 
            and assets, and avoidance of conflicts of interest. Personal relationships and outside activities 
            must not compromise professional judgment or company interests.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Anti-Corruption and Compliance</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            TEKO MSV maintains zero tolerance for corruption, bribery, or unethical business practices. 
            We comply with all applicable laws including anti-bribery regulations, trade compliance requirements, 
            environmental protection standards, and workplace safety regulations. All employees receive 
            regular training on compliance requirements, and violations are subject to disciplinary action 
            up to and including termination.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Customer Relations Ethics</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Customer relationships are built on trust, honesty, and mutual respect. We provide accurate 
            information about products and services, honor all commitments and warranties, protect customer 
            data and privacy, respond promptly to concerns and complaints, and maintain professional standards 
            in all interactions. Customer safety is paramount in all product development and service delivery decisions.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Supplier and Partner Relations</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Our supplier and partner relationships are conducted with fairness, transparency, and mutual 
            benefit. We expect partners to share our commitment to ethical business practices, compliance 
            with applicable laws and regulations, fair labor practices and worker safety, environmental 
            responsibility, and quality standards. Regular assessments ensure partner alignment with our values.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Reporting and Investigation</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            TEKO MSV encourages the reporting of ethical concerns through multiple confidential channels 
            including anonymous ethics hotline, direct supervisor communication, HR department reporting, 
            and executive leadership access. All reports are investigated thoroughly and impartially. 
            We maintain strict non-retaliation policies protecting individuals who report concerns in good faith.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Environmental Responsibility</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Environmental stewardship is integral to our ethical framework. We minimize environmental 
            impact through sustainable manufacturing practices, responsible waste management and recycling 
            programs, energy-efficient operations and facilities, compliance with environmental regulations, 
            and development of eco-friendly vehicle technologies. Our commitment extends to supplier 
            environmental standards and community environmental initiatives.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Continuous Improvement</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Our ethics program undergoes regular review and enhancement through annual policy updates, 
            employee feedback integration, industry best practice adoption, regulatory change adaptation, 
            and performance measurement against ethical standards. Leadership commitment ensures adequate 
            resources for ethics program implementation and maintains accountability at all organizational levels.
          </p>
          
          <div className="bg-teko-orange bg-opacity-5 border border-teko-orange border-opacity-20 rounded-lg p-6 mt-8">
            <h3 className="text-lg font-semibold text-teko-orange mb-2">Ethics Resources</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• Ethics Hotline: 1-800-ETHICS-1 (confidential and anonymous)</li>
              <li>• Email: ethics@tekomsv.com for non-urgent ethical concerns</li>
              <li>• Online reporting portal available on employee intranet</li>
              <li>• HR department available for guidance and consultation</li>
              <li>• Regular ethics training required for all employees</li>
              <li>• Ethics committee meets quarterly to review policies and cases</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
