import { useSEO } from '@/hooks/use-seo';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { HelpCircle, Phone, Mail } from 'lucide-react';

export default function FAQ() {
  useSEO({
    title: "Frequently Asked Questions - TEKO Medium Speed Vehicles",
    description: "Get answers to common questions about TEKO MSV medium speed vehicles, fleet management services, rental programs, and professional transportation solutions.",
    keywords: "teko medium speed vehicles FAQ, fleet management questions, vehicle rental FAQ, professional vehicle services questions"
  });

  const faqCategories = [
    {
      title: "General Information",
      icon: HelpCircle,
      questions: [
        {
          q: "What does TEKO MSV specialize in?",
          a: "TEKO Medium Speed Vehicles specializes in professional fleet solutions, vehicle rental services, and comprehensive support for medium speed vehicles used in commercial, industrial, and institutional applications."
        },
        {
          q: "What types of vehicles does TEKO MSV offer?",
          a: "We focus on medium speed vehicles designed for commercial, industrial, and institutional use, with emphasis on safety, reliability, and professional applications including campus transportation, business facilities, and specialized commercial use."
        },
        {
          q: "Where does TEKO MSV operate?",
          a: "We serve the continental United States as our primary market, with specialized logistics for Alaska and Hawaii, and international shipping to select countries with established trade agreements."
        },
        {
          q: "What are TEKO MSV's business hours?",
          a: "We're open Monday-Friday: 8:00 AM - 6:00 PM EST, and Saturday: 9:00 AM - 4:00 PM EST. Contact us at 1-800-TEKO-MSV or info@tekomsv.com for immediate assistance."
        }
      ]
    },
    {
      title: "Services & Solutions",
      icon: HelpCircle,
      questions: [
        {
          q: "What services does TEKO MSV provide?",
          a: "We provide comprehensive fleet management solutions, flexible vehicle rental programs, secure storage and maintenance services, professional delivery coordination, and custom vehicle configuration services tailored to your specific needs."
        },
        {
          q: "Do you offer training for vehicle operators?",
          a: "Yes, we provide comprehensive operator training programs including safety protocols, vehicle operation certification, and ongoing support to ensure safe and efficient use of your medium speed vehicles."
        },
        {
          q: "What makes TEKO MSV different from competitors?",
          a: "Our focus on professional-grade medium speed vehicles, comprehensive fleet management services, nationwide coverage, and commitment to customer satisfaction through transparent policies and expert support sets us apart."
        }
      ]
    },
    {
      title: "Rental & Pricing",
      icon: HelpCircle,
      questions: [
        {
          q: "What are your rental requirements?",
          a: "Renters must be 21+ with a valid driver's license, commercial insurance coverage naming TEKO MSV as additional insured, and security deposit equal to one month's rental fee. We offer flexible periods from daily to multi-year contracts."
        },
        {
          q: "How long does delivery take?",
          a: "Standard delivery takes 5-10 business days within the continental United States. Expedited delivery is available in 2-3 business days for an additional fee. Fleet orders require 2-4 weeks depending on quantity and customization requirements."
        },
        {
          q: "What types of insurance are required for rentals?",
          a: "Commercial insurance coverage naming TEKO MSV as additional insured, with minimum $1 million general liability and full replacement value coverage for business use applications."
        },
        {
          q: "Do you offer volume discounts for fleet rentals?",
          a: "Yes, we provide customized pricing for fleet orders and long-term contracts. Contact our fleet specialists for volume pricing and comprehensive fleet management solutions."
        }
      ]
    },
    {
      title: "Storage & Maintenance",
      icon: HelpCircle,
      questions: [
        {
          q: "Do you offer vehicle storage services?",
          a: "Yes, we provide secure storage with climate-controlled environments, 24/7 security monitoring, and regular maintenance services. Storage rates range from $150-500 monthly depending on facility type and included services."
        },
        {
          q: "What maintenance services are included?",
          a: "Our maintenance programs include preventive maintenance scheduling, safety system inspections, performance monitoring, and immediate issue resolution. Maintenance is included with monthly rental plans and available separately for owned vehicles."
        },
        {
          q: "How do you handle emergency repairs?",
          a: "We provide 24/7 emergency support with rapid response capabilities, mobile repair services where possible, and replacement vehicles to minimize downtime for critical operations."
        }
      ]
    },
    {
      title: "Safety & Compliance",
      icon: HelpCircle,
      questions: [
        {
          q: "What safety certifications do your vehicles have?",
          a: "All vehicles meet or exceed DOT regulations, Federal Motor Vehicle Safety Standards, and industry certifications. We maintain comprehensive safety inspection protocols and performance validation testing."
        },
        {
          q: "Do you provide safety training?",
          a: "Yes, we offer certified operator training courses, safety protocol education, emergency procedure training, and ongoing safety refresher programs to ensure safe vehicle operation."
        },
        {
          q: "How do you ensure regulatory compliance?",
          a: "We maintain compliance with all applicable federal, state, and local regulations including DOT, OSHA, ADA requirements, and industry-specific standards through regular audits and updates."
        }
      ]
    },
    {
      title: "Support & Contact",
      icon: HelpCircle,
      questions: [
        {
          q: "How can I contact customer support?",
          a: "You can reach us at 1-800-TEKO-MSV (1-800-835-6678), email info@tekomsv.com, or visit our website contact form. We provide dedicated account managers for fleet clients and 24/7 emergency support."
        },
        {
          q: "Do you offer technical support?",
          a: "Yes, we provide comprehensive technical support including troubleshooting assistance, maintenance guidance, and performance optimization recommendations through our experienced technical team."
        },
        {
          q: "What if I need help outside business hours?",
          a: "We offer 24/7 emergency support for critical issues, safety concerns, and operational emergencies. Non-emergency inquiries are handled during business hours with next-business-day response guaranteed."
        }
      ]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-teko-navy mb-4">Frequently Asked Questions</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Find answers to the most common questions about TEKO MSV medium speed vehicles, 
          fleet management services, rental programs, and professional support solutions.
        </p>
      </div>

      <div className="space-y-8">
        {faqCategories.map((category, categoryIndex) => (
          <Card key={categoryIndex}>
            <CardHeader>
              <CardTitle className="flex items-center text-2xl text-teko-navy">
                <category.icon className="h-6 w-6 mr-3 text-teko-blue" />
                {category.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {category.questions.map((faq, faqIndex) => (
                  <AccordionItem key={faqIndex} value={`${categoryIndex}-${faqIndex}`}>
                    <AccordionTrigger className="text-left text-teko-navy hover:text-teko-blue">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-700 leading-relaxed">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        ))}
      </div>

      <section className="mt-16 bg-teko-light-blue p-8 rounded-lg">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-teko-navy mb-4">Still Have Questions?</h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Our experienced team is ready to help you find the perfect medium speed vehicle 
            solution for your specific needs. Contact us for personalized assistance.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="flex items-center justify-center space-x-4">
              <Phone className="h-8 w-8 text-teko-blue" />
              <div className="text-left">
                <h3 className="text-lg font-semibold text-teko-navy">Call Us</h3>
                <p className="text-teko-blue font-medium">1-800-TEKO-MSV</p>
                <p className="text-sm text-gray-600">Professional consultation available</p>
              </div>
            </div>
            
            <div className="flex items-center justify-center space-x-4">
              <Mail className="h-8 w-8 text-teko-blue" />
              <div className="text-left">
                <h3 className="text-lg font-semibold text-teko-navy">Email Us</h3>
                <p className="text-teko-blue font-medium">info@tekomsv.com</p>
                <p className="text-sm text-gray-600">Detailed inquiries welcome</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <Button size="lg" className="bg-teko-blue hover:bg-blue-700 text-white mr-4">
              Contact Our Experts
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-teko-orange text-teko-orange hover:bg-teko-orange hover:text-white"
              onClick={() => window.open('https://tigongolfcarts.com/inventory', '_blank')}
            >
              Visit this site for other Medium Speed Vehicles
            </Button>
          </div>
        </div>
      </section>

      <section className="mt-12 text-center">
        <h3 className="text-2xl font-bold text-teko-navy mb-4">Popular Topics</h3>
        <div className="flex flex-wrap justify-center gap-3">
          {[
            "Fleet Management", "Vehicle Rental", "Safety Training", "Delivery Services",
            "Storage Solutions", "Maintenance Programs", "Pricing Information", "Insurance Requirements"
          ].map((topic, index) => (
            <span 
              key={index}
              className="px-4 py-2 bg-white border border-teko-blue text-teko-blue rounded-full text-sm hover:bg-teko-blue hover:text-white transition-colors cursor-pointer"
            >
              {topic}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}