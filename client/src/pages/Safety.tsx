import { useSEO } from '@/hooks/use-seo';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, Award, CheckCircle, AlertTriangle, Users, Wrench } from 'lucide-react';

export default function Safety() {
  useSEO({
    title: "Medium Speed Vehicle Safety Standards - Professional Certification",
    description: "TEKO MSV maintains the highest safety standards for medium speed vehicles with comprehensive certification, training, and compliance programs for commercial applications.",
    keywords: "medium speed vehicle safety, commercial vehicle safety standards, professional vehicle certification, fleet safety compliance"
  });

  const safetyFeatures = [
    {
      icon: Shield,
      title: "Advanced Safety Systems",
      description: "Industry-leading safety technology integrated into every vehicle",
      details: [
        "Multi-point safety inspection protocols",
        "Advanced braking systems",
        "Visibility enhancement features",
        "Emergency response capabilities"
      ]
    },
    {
      icon: Award,
      title: "Professional Certifications",
      description: "Comprehensive certification programs for all equipment",
      details: [
        "DOT compliance verification",
        "Industry safety certifications",
        "Regular inspection schedules",
        "Performance validation testing"
      ]
    },
    {
      icon: Users,
      title: "Operator Training",
      description: "Complete training programs for safe vehicle operation",
      details: [
        "Certified operator training courses",
        "Safety protocol education",
        "Emergency procedure training",
        "Ongoing safety refresher programs"
      ]
    },
    {
      icon: Wrench,
      title: "Maintenance Excellence",
      description: "Preventive maintenance programs ensure optimal safety",
      details: [
        "Scheduled maintenance protocols",
        "Safety system inspections",
        "Performance monitoring",
        "Immediate issue resolution"
      ]
    }
  ];

  const complianceStandards = [
    {
      category: "Federal Compliance",
      standards: [
        "Department of Transportation (DOT) regulations",
        "Federal Motor Vehicle Safety Standards",
        "Occupational Safety and Health Administration (OSHA)",
        "Americans with Disabilities Act (ADA) compliance"
      ]
    },
    {
      category: "Industry Standards",
      standards: [
        "Society of Automotive Engineers (SAE) standards",
        "American National Standards Institute (ANSI)",
        "International Organization for Standardization (ISO)",
        "National Institute for Occupational Safety (NIOSH)"
      ]
    },
    {
      category: "Safety Certifications",
      standards: [
        "Vehicle safety inspection certifications",
        "Equipment performance certifications",
        "Operator training certifications",
        "Maintenance protocol certifications"
      ]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-teko-navy mb-4">Medium Speed Vehicle Safety Excellence</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Safety is our top priority. TEKO MSV maintains the highest safety standards through 
          comprehensive certification programs, advanced safety systems, and rigorous compliance 
          with all applicable regulations and industry best practices.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {safetyFeatures.map((feature, index) => (
          <Card key={index} className="h-full hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-teko-blue rounded-lg flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-teko-navy">{feature.title}</CardTitle>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {feature.details.map((detail, detailIndex) => (
                  <li key={detailIndex} className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">{detail}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      <section className="mb-16">
        <h2 className="text-3xl font-bold text-teko-navy mb-8 text-center">Compliance & Standards</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {complianceStandards.map((compliance, index) => (
            <Card key={index} className="h-full">
              <CardHeader>
                <CardTitle className="text-teko-blue text-center">{compliance.category}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {compliance.standards.map((standard, standardIndex) => (
                    <li key={standardIndex} className="flex items-start">
                      <Badge variant="outline" className="border-teko-orange text-teko-orange text-xs mr-3 flex-shrink-0">
                        ✓
                      </Badge>
                      <span className="text-gray-700 text-sm">{standard}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-teko-light-blue p-8 rounded-lg mb-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-teko-navy mb-4">Safety Protocol Implementation</h2>
          <p className="text-gray-700 max-w-2xl mx-auto">
            Our comprehensive safety protocols ensure every aspect of vehicle operation 
            meets or exceeds industry standards for professional applications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg text-center">
            <AlertTriangle className="h-8 w-8 text-teko-orange mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-teko-navy mb-2">Risk Assessment</h3>
            <p className="text-sm text-gray-600">Comprehensive risk evaluation for all applications</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg text-center">
            <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-teko-navy mb-2">Safety Validation</h3>
            <p className="text-sm text-gray-600">Multi-point inspection and certification processes</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg text-center">
            <Users className="h-8 w-8 text-teko-blue mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-teko-navy mb-2">Training Programs</h3>
            <p className="text-sm text-gray-600">Certified operator education and safety protocols</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg text-center">
            <Shield className="h-8 w-8 text-teko-navy mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-teko-navy mb-2">Ongoing Monitoring</h3>
            <p className="text-sm text-gray-600">Continuous safety performance evaluation</p>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-teko-navy to-teko-blue text-white p-8 rounded-lg mb-16">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Safety Commitment Statement</h2>
          <p className="text-xl mb-6 opacity-90 max-w-3xl mx-auto">
            At TEKO Medium Speed Vehicles, we are committed to maintaining the highest safety 
            standards in every aspect of our operations. From vehicle selection and certification 
            to operator training and ongoing maintenance, safety is integrated into everything we do.
          </p>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-2xl font-bold mb-2">100%</h3>
              <p className="opacity-90">Safety Compliance</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">24/7</h3>
              <p className="opacity-90">Safety Support</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">Zero</h3>
              <p className="opacity-90">Tolerance for Shortcuts</p>
            </div>
          </div>
        </div>
      </section>

      <section className="text-center">
        <h2 className="text-3xl font-bold text-teko-navy mb-4">Safety Questions or Concerns?</h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Our safety experts are available to address any questions about our safety protocols, 
          certification processes, or training programs. Contact us for detailed safety information.
        </p>
        <div className="space-y-4">
          <div className="space-y-2 text-gray-600">
            <p><strong>Safety Department:</strong> <a href="tel:1-844-847-9438" className="hover:text-teko-blue transition-colors">1-844-847-9438</a></p>
            <p><strong>Email:</strong> safety@tekomsv.com</p>
            <p><strong>Emergency Support:</strong> Available 24/7 for safety-related concerns</p>
          </div>
        </div>
      </section>
    </div>
  );
}