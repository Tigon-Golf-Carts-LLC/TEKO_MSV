import Breadcrumb from '@/components/Breadcrumb';
import { useSEO } from '@/hooks/use-seo';

export default function StaffingReport() {
  useSEO({
    title: "Staffing Report",
    description: "Transparent workforce composition and employment practices at TEKO MSV with detailed organizational structure and diversity initiatives. Call 1-844-844-6638.",
    keywords: "staffing report, workforce composition, employment data, TEKO MSV, organizational structure",
    canonical: "https://tekomsv.com/work-policies/staffing-report",
    ogImage: "/teko-logo.png"
  });

  return (
    <div className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[
          { label: "Home", href: "/" },
          { label: "Work Policies", href: "/" },
          { label: "Staffing Report" }
        ]} />
        
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">Staffing Report</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 leading-relaxed mb-6">
            TEKO Medium Speed Vehicles maintains transparency in our workforce composition and employment 
            practices through regular staffing reports. This report provides insight into our organizational 
            structure, hiring practices, employee development programs, and commitment to building a 
            diverse and inclusive workplace.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Organizational Structure</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            TEKO MSV operates with a lean organizational structure designed for efficiency and innovation. 
            Our leadership team includes executives with extensive automotive industry experience, 
            engineering managers with specialized medium speed vehicle expertise, operations leaders 
            focused on manufacturing and quality control, and customer service professionals dedicated 
            to client satisfaction. This structure enables rapid decision-making and responsive customer service.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Workforce Composition</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            As of our most recent reporting period, TEKO MSV employs professionals across multiple disciplines 
            including engineering and product development teams representing 35% of our workforce, 
            manufacturing and quality assurance personnel comprising 30% of staff, sales and customer 
            service representatives accounting for 20% of employees, and administrative and support functions 
            making up 15% of our team. This balanced composition reflects our focus on innovation and customer service.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Hiring and Recruitment</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Our recruitment strategy emphasizes attracting top talent through competitive compensation packages, 
            comprehensive benefits including health insurance and retirement planning, professional development 
            opportunities and career advancement paths, flexible work arrangements supporting work-life balance, 
            and inclusive hiring practices ensuring equal opportunity. We partner with technical schools and 
            universities to identify emerging talent in automotive and engineering fields.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Employee Development Programs</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            TEKO MSV invests significantly in employee development through comprehensive onboarding programs 
            for new hires, ongoing technical training and certification opportunities, leadership development 
            tracks for career advancement, cross-functional training to build versatile skill sets, and 
            tuition reimbursement programs supporting continued education. Regular performance reviews 
            ensure individual development plans align with company objectives and personal career goals.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Retention and Satisfaction</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Employee retention rates consistently exceed industry averages, reflecting our commitment to 
            workplace satisfaction. Annual employee satisfaction surveys indicate high levels of engagement 
            with company mission and values, satisfaction with compensation and benefits packages, 
            appreciation for professional development opportunities, and positive workplace culture ratings. 
            Exit interviews provide valuable feedback for continuous improvement of employment practices.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Diversity and Inclusion Metrics</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            TEKO MSV tracks diversity metrics across all organizational levels and departments. Our efforts 
            to build an inclusive workplace include gender representation improvements in technical roles, 
            ethnic diversity initiatives in recruitment and advancement, age diversity spanning from recent 
            graduates to experienced professionals, and veteran hiring programs recognizing military experience. 
            Regular diversity training ensures all employees contribute to an inclusive work environment.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Safety and Wellness</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Employee safety and wellness are paramount priorities reflected in our comprehensive safety 
            training programs, workplace injury prevention initiatives, mental health and wellness support 
            services, ergonomic assessments and equipment provision, and regular safety audits and 
            improvements. Our safety record consistently meets or exceeds industry standards, demonstrating 
            our commitment to protecting our most valuable asset - our employees.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Future Workforce Planning</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Strategic workforce planning anticipates future needs based on business growth projections, 
            technology evolution requirements, market expansion plans, and succession planning for key 
            positions. We continuously evaluate skill requirements, identify training needs, and develop 
            recruitment strategies to ensure we maintain the expertise necessary to lead in the medium 
            speed vehicle industry while providing career growth opportunities for existing employees.
          </p>
          
          <div className="bg-teko-navy bg-opacity-5 border border-teko-navy border-opacity-20 rounded-lg p-6 mt-8">
            <h3 className="text-lg font-semibold text-teko-navy mb-2">Employment Opportunities</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• Current openings posted at careers@tekomsv.com</li>
              <li>• Internship programs available for students and recent graduates</li>
              <li>• Competitive benefits package including health, dental, and vision insurance</li>
              <li>• Professional development budget allocated for each employee annually</li>
              <li>• Flexible work arrangements supporting work-life balance</li>
              <li>• Equal opportunity employer committed to diversity and inclusion</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
