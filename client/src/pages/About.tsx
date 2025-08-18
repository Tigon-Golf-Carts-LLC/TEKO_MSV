import { useSEO } from '@/hooks/use-seo';

export default function About() {
  useSEO({
    title: "About TEKO Medium Speed Vehicles - Professional Fleet Solutions",
    description: "Learn about TEKO MSV's commitment to excellence in medium speed vehicles, fleet management, and professional transportation solutions across the United States.",
    keywords: "about teko medium speed vehicles, company history, professional fleet solutions, medium speed vehicle experts, commercial vehicle specialists"
  });

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold text-teko-navy mb-8">About TEKO Medium Speed Vehicles</h1>
      
      <div className="prose max-w-none space-y-6">
        <section>
          <h2 className="text-2xl font-semibold text-teko-blue mb-4">Company Overview</h2>
          <p className="text-gray-700 mb-4">
            TEKO Medium Speed Vehicles (TEKO MSV) is a leading provider of professional fleet solutions, 
            specializing in medium speed vehicles for commercial, industrial, and institutional applications. 
            Founded with a commitment to excellence, safety, and customer satisfaction, we serve clients 
            across the continental United States with comprehensive vehicle solutions.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-teko-blue mb-4">Our Mission</h2>
          <p className="text-gray-700 mb-4">
            To provide superior medium speed vehicle solutions that enhance operational efficiency, 
            ensure safety compliance, and deliver exceptional value to our clients through professional 
            service and innovative fleet management approaches.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-teko-blue mb-4">Core Values</h2>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li><strong>Safety First:</strong> Every vehicle and service meets the highest safety standards</li>
            <li><strong>Professional Excellence:</strong> Delivering superior service with expert knowledge</li>
            <li><strong>Customer Focus:</strong> Tailored solutions that meet specific client needs</li>
            <li><strong>Innovation:</strong> Embracing technology and best practices for optimal results</li>
            <li><strong>Integrity:</strong> Transparent, honest business practices in all interactions</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-teko-blue mb-4">Service Excellence</h2>
          <p className="text-gray-700 mb-4">
            Our comprehensive approach includes fleet management, rental services, storage solutions, 
            delivery coordination, and ongoing maintenance support. We understand that every client 
            has unique requirements, and we work closely with organizations to develop customized 
            solutions that maximize efficiency and value.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-teko-blue mb-4">Industry Expertise</h2>
          <p className="text-gray-700 mb-4">
            With extensive experience in medium speed vehicle applications, our team brings deep 
            understanding of commercial transportation needs, regulatory requirements, and operational 
            best practices. We serve diverse industries including construction, healthcare, education, 
            government, and private enterprise.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-teko-blue mb-4">Geographic Coverage</h2>
          <p className="text-gray-700 mb-4">
            TEKO MSV provides nationwide service across the continental United States, with specialized 
            logistics capabilities for Alaska and Hawaii. Our strategic partnerships and regional 
            expertise ensure reliable service delivery regardless of location.
          </p>
        </section>

        <section className="bg-teko-light-blue p-6 rounded-lg">
          <h2 className="text-2xl font-semibold text-teko-navy mb-4">Contact Our Team</h2>
          <p className="text-gray-700 mb-4">
            Ready to explore how TEKO MSV can enhance your transportation and fleet management needs? 
            Our experienced professionals are here to provide consultation and develop solutions 
            tailored to your requirements.
          </p>
          <div className="space-y-2 text-gray-700">
            <p><strong>Phone:</strong> 1-800-TEKO-MSV (1-800-835-6678)</p>
            <p><strong>Email:</strong> info@tekomsv.com</p>
            <p><strong>Business Hours:</strong></p>
            <ul className="list-disc pl-6">
              <li>Monday-Friday: 8:00 AM - 6:00 PM EST</li>
              <li>Saturday: 9:00 AM - 4:00 PM EST</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}