import { useSEO } from '@/hooks/use-seo';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, GraduationCap, Hospital, Factory, Shield, Briefcase } from 'lucide-react';

export default function Industries() {
  useSEO({
    title: "Industries Served - Medium Speed Vehicle Solutions by Sector",
    description: "TEKO MSV serves diverse industries with specialized medium speed vehicle solutions including healthcare, education, government, manufacturing, and commercial applications.",
    keywords: "medium speed vehicles by industry, commercial vehicle applications, healthcare transportation, educational vehicle solutions, government fleet services"
  });

  const industries = [
    {
      icon: Hospital,
      title: "Healthcare & Medical",
      description: "Specialized transportation solutions for healthcare facilities and medical campus operations",
      applications: [
        "Hospital campus transportation",
        "Medical equipment transport",
        "Patient shuttle services",
        "Emergency response support",
        "Medical supply logistics"
      ],
      benefits: [
        "ADA compliance capabilities",
        "Medical equipment integration",
        "Emergency response features",
        "Hygiene and safety protocols"
      ]
    },
    {
      icon: GraduationCap,
      title: "Educational Institutions",
      description: "Comprehensive fleet solutions for schools, colleges, and universities",
      applications: [
        "Campus shuttle services",
        "Maintenance and grounds keeping",
        "Security patrol vehicles",
        "Event support transportation",
        "Research facility logistics"
      ],
      benefits: [
        "Student safety prioritization",
        "Budget-friendly solutions",
        "Flexible scheduling options",
        "Educational institution compliance"
      ]
    },
    {
      icon: Shield,
      title: "Government & Municipal",
      description: "Professional fleet management for government agencies and municipal operations",
      applications: [
        "Municipal service operations",
        "Government facility transport",
        "Public safety support",
        "Park and recreation services",
        "Administrative facility logistics"
      ],
      benefits: [
        "Government compliance standards",
        "Taxpayer value optimization",
        "Transparent pricing",
        "Public sector service expertise"
      ]
    },
    {
      icon: Factory,
      title: "Manufacturing & Industrial",
      description: "Heavy-duty solutions for industrial facilities and manufacturing operations",
      applications: [
        "Factory floor transportation",
        "Warehouse operations",
        "Industrial site logistics",
        "Equipment and material transport",
        "Maintenance facility access"
      ],
      benefits: [
        "Industrial-grade durability",
        "Heavy-duty performance",
        "Safety in industrial environments",
        "Maintenance optimization"
      ]
    },
    {
      icon: Briefcase,
      title: "Corporate & Commercial",
      description: "Professional transportation solutions for business facilities and corporate campuses",
      applications: [
        "Corporate campus transportation",
        "Business facility logistics",
        "Executive transportation",
        "Conference and event support",
        "Commercial property management"
      ],
      benefits: [
        "Professional appearance",
        "Executive-level service",
        "Corporate compliance",
        "Brand representation"
      ]
    },
    {
      icon: Building2,
      title: "Hospitality & Tourism",
      description: "Enhanced guest experience solutions for hotels, resorts, and tourism facilities",
      applications: [
        "Resort guest transportation",
        "Hotel shuttle services",
        "Tourism facility access",
        "Event venue logistics",
        "Hospitality service enhancement"
      ],
      benefits: [
        "Guest experience optimization",
        "Premium service delivery",
        "Hospitality industry expertise",
        "Flexible service arrangements"
      ]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-teko-navy mb-4">Industries We Serve</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          TEKO MSV provides specialized medium speed vehicle solutions across diverse industries, 
          with deep understanding of sector-specific requirements, compliance standards, and 
          operational challenges to deliver optimal transportation solutions.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {industries.map((industry, index) => (
          <Card key={index} className="h-full hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-teko-blue rounded-lg flex items-center justify-center mb-4">
                <industry.icon className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-teko-navy">{industry.title}</CardTitle>
              <p className="text-gray-600 text-sm">{industry.description}</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-teko-blue mb-2">Common Applications</h4>
                <ul className="space-y-1">
                  {industry.applications.map((app, appIndex) => (
                    <li key={appIndex} className="flex items-center text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 bg-teko-orange rounded-full mr-3 flex-shrink-0"></div>
                      {app}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-teko-blue mb-2">Industry Benefits</h4>
                <div className="flex flex-wrap gap-2">
                  {industry.benefits.map((benefit, benefitIndex) => (
                    <Badge 
                      key={benefitIndex} 
                      variant="outline" 
                      className="border-teko-orange text-teko-orange text-xs"
                    >
                      {benefit}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <section className="bg-teko-light-blue p-8 rounded-lg mb-16">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-teko-navy mb-4">Cross-Industry Expertise</h2>
          <p className="text-gray-700 max-w-2xl mx-auto mb-8">
            Our experience across multiple industries provides unique insights and 
            best practices that benefit all our clients, regardless of sector.
          </p>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-2xl font-bold text-teko-blue mb-2">15+</h3>
              <p className="text-gray-600">Industries Served</p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-2xl font-bold text-teko-blue mb-2">500+</h3>
              <p className="text-gray-600">Client Organizations</p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-2xl font-bold text-teko-blue mb-2">50</h3>
              <p className="text-gray-600">States Served</p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-2xl font-bold text-teko-blue mb-2">24/7</h3>
              <p className="text-gray-600">Industry Support</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-3xl font-bold text-teko-navy mb-8 text-center">Industry-Specific Advantages</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-teko-blue mb-3">Regulatory Expertise</h3>
              <p className="text-gray-700 mb-3">
                Deep understanding of industry-specific regulations, compliance requirements, 
                and safety standards across healthcare, education, government, and commercial sectors.
              </p>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• HIPAA compliance for healthcare applications</li>
                <li>• ADA accessibility requirements</li>
                <li>• Government procurement standards</li>
                <li>• Educational institution safety protocols</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-teko-blue mb-3">Operational Understanding</h3>
              <p className="text-gray-700 mb-3">
                Comprehensive knowledge of operational workflows, peak usage patterns, 
                and efficiency requirements specific to each industry sector.
              </p>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Academic calendar considerations</li>
                <li>• Healthcare emergency response needs</li>
                <li>• Manufacturing shift patterns</li>
                <li>• Corporate event scheduling</li>
              </ul>
            </div>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-teko-blue mb-3">Customized Solutions</h3>
              <p className="text-gray-700 mb-3">
                Tailored vehicle configurations and service packages designed to meet 
                the unique requirements and constraints of each industry vertical.
              </p>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Medical equipment integration options</li>
                <li>• Security features for government use</li>
                <li>• Durability enhancements for industrial applications</li>
                <li>• Comfort features for hospitality services</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-teko-blue mb-3">Partnership Approach</h3>
              <p className="text-gray-700 mb-3">
                Long-term partnership focus with industry-specific account management, 
                specialized support teams, and ongoing consultation services.
              </p>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Dedicated industry specialists</li>
                <li>• Sector-specific training programs</li>
                <li>• Industry conference participation</li>
                <li>• Best practice sharing networks</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="text-center bg-gradient-to-r from-teko-navy to-teko-blue text-white p-8 rounded-lg">
        <h2 className="text-3xl font-bold mb-4">Ready to Explore Industry Solutions?</h2>
        <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
          Contact our industry specialists to discover how TEKO MSV can address your 
          sector-specific transportation challenges with customized medium speed vehicle solutions.
        </p>
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-2xl font-bold">1-800-TEKO-MSV</p>
            <p className="opacity-90">Industry Solutions Hotline</p>
            <p className="text-sm opacity-75">industry@tekomsv.com | Available 24/7 for consultations</p>
          </div>
        </div>
      </section>
    </div>
  );
}