import Breadcrumb from '@/components/Breadcrumb';
import { useSEO } from '@/hooks/use-seo';

export default function DiversityPolicy() {
  useSEO({
    title: "Diversity Policy",
    description: "Equal opportunity employment and inclusive workplace practices at TEKO MSV fostering diversity and innovation through varied perspectives. Call 1-844-844-6638.",
    keywords: "diversity policy, equal opportunity, inclusion, TEKO MSV, workplace diversity",
    canonical: "https://tekomsv.com/work-policies/diversity-policy",
    ogImage: "/teko-logo.png"
  });

  return (
    <div className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[
          { label: "Home", href: "/" },
          { label: "Work Policies", href: "/" },
          { label: "Diversity Policy" }
        ]} />
        
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">Diversity Policy</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 leading-relaxed mb-6">
            TEKO Medium Speed Vehicles is committed to fostering a diverse, inclusive, and equitable workplace 
            where all employees can thrive regardless of race, gender, age, religion, sexual orientation, 
            disability status, or any other protected characteristic. Our diversity policy reflects our 
            core values and drives innovation through varied perspectives and experiences.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Equal Opportunity Commitment</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            TEKO MSV provides equal employment opportunities in all aspects of employment including recruitment, 
            hiring, promotions, compensation, training, and professional development. We do not discriminate 
            based on protected characteristics and actively work to eliminate barriers that may prevent 
            full participation of all qualified individuals in our workforce and leadership positions.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Inclusive Workplace Culture</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            We cultivate an inclusive environment where diverse perspectives are valued and respected through 
            employee resource groups supporting various communities, mentorship programs pairing diverse 
            employees with senior leaders, cultural awareness training and education programs, and flexible 
            policies accommodating different needs and backgrounds. Regular climate surveys measure our 
            progress and identify areas for improvement.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Recruitment and Hiring</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Our recruitment practices actively seek diverse candidates through partnerships with diverse 
            professional organizations, outreach to historically black colleges and universities, 
            women's engineering programs, and veteran organizations. Job postings use inclusive language, 
            interview panels include diverse representation, and hiring decisions are based solely on 
            qualifications, experience, and potential for success.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Professional Development</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Professional development opportunities are available to all employees with special emphasis 
            on supporting underrepresented groups through leadership development programs, skills training 
            and certification support, conference attendance and networking opportunities, and succession 
            planning that ensures diverse representation in leadership pipeline. Performance evaluations 
            are conducted fairly and consistently across all groups.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Supplier Diversity</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            TEKO MSV actively seeks partnerships with minority-owned, women-owned, veteran-owned, and 
            small disadvantaged businesses. Our supplier diversity program includes procurement goals 
            for diverse suppliers, outreach and development programs for emerging diverse businesses, 
            mentorship opportunities for small suppliers, and reporting on supplier diversity metrics 
            to track progress and accountability.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Accountability and Measurement</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Diversity metrics are tracked and reported regularly including workforce demographics at 
            all levels, promotion and retention rates by demographic groups, pay equity analysis and 
            remediation, and employee engagement scores. Executive compensation includes diversity 
            metrics, and all managers receive training on unconscious bias and inclusive leadership practices.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Community Engagement</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Our commitment extends beyond our workplace through community partnerships with diverse 
            organizations, scholarship programs for underrepresented students in STEM fields, 
            volunteer opportunities supporting diversity initiatives, and participation in industry 
            diversity councils and forums. We believe diverse communities strengthen our business 
            and contribute to sustainable success.
          </p>
          
          <div className="bg-teko-blue bg-opacity-5 border border-teko-blue border-opacity-20 rounded-lg p-6 mt-8">
            <h3 className="text-lg font-semibold text-teko-blue mb-2">Diversity Initiatives</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• Employee resource groups supporting various communities</li>
              <li>• Unconscious bias training for all employees and managers</li>
              <li>• Diverse candidate requirements for leadership positions</li>
              <li>• Regular pay equity audits and remediation processes</li>
              <li>• Community partnerships with diverse organizations</li>
              <li>• Supplier diversity goals and tracking systems</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
