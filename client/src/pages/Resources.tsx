import { useSEO } from '@/hooks/use-seo';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, FileText, BookOpen, Video, Users, Phone } from 'lucide-react';

export default function Resources() {
  useSEO({
    title: "Resources & Support - TEKO Medium Speed Vehicles Documentation",
    description: "Access comprehensive resources, documentation, training materials, and support guides for TEKO MSV medium speed vehicles and fleet management services.",
    keywords: "medium speed vehicle resources, fleet management documentation, vehicle training materials, professional support guides"
  });

  const resourceCategories = [
    {
      icon: FileText,
      title: "Documentation Library",
      description: "Comprehensive guides and documentation for all services",
      resources: [
        "Vehicle Operation Manuals",
        "Fleet Management Guides",
        "Safety Protocol Documentation",
        "Maintenance Schedules",
        "Compliance Checklists"
      ]
    },
    {
      icon: BookOpen,
      title: "Training Materials",
      description: "Educational resources for operators and fleet managers",
      resources: [
        "Operator Certification Courses",
        "Safety Training Programs",
        "Fleet Management Best Practices",
        "Emergency Procedures Guide",
        "Performance Optimization Tips"
      ]
    },
    {
      icon: Video,
      title: "Video Resources",
      description: "Visual learning materials and demonstration videos",
      resources: [
        "Vehicle Operation Demonstrations",
        "Safety Procedure Videos",
        "Maintenance Training Clips",
        "Fleet Setup Tutorials",
        "Troubleshooting Guides"
      ]
    },
    {
      icon: Users,
      title: "Support Tools",
      description: "Interactive tools and calculators for fleet planning",
      resources: [
        "Fleet Size Calculator",
        "Cost Analysis Tools",
        "Performance Metrics Dashboard",
        "Maintenance Scheduling Tools",
        "ROI Analysis Worksheets"
      ]
    }
  ];

  const quickLinks = [
    {
      title: "Emergency Support",
      description: "24/7 emergency assistance",
      contact: "1-844-847-9438",
      icon: Phone
    },
    {
      title: "Technical Support",
      description: "Expert technical assistance",
      contact: "support@tekomsv.com",
      icon: FileText
    },
    {
      title: "Training Schedules",
      description: "Upcoming training sessions",
      contact: "training@tekomsv.com",
      icon: BookOpen
    },
    {
      title: "Fleet Consultation",
      description: "Professional fleet planning",
      contact: "fleet@tekomsv.com",
      icon: Users
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-teko-navy mb-4">Resources & Support</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Access comprehensive resources, documentation, and support materials to maximize 
          the value of your TEKO MSV medium speed vehicle solutions. From operator training 
          to fleet management best practices, we provide the tools you need for success.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {resourceCategories.map((category, index) => (
          <Card key={index} className="h-full hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-teko-blue rounded-lg flex items-center justify-center">
                  <category.icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-teko-navy">{category.title}</CardTitle>
                  <p className="text-gray-600 text-sm">{category.description}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 mb-4">
                {category.resources.map((resource, resourceIndex) => (
                  <li key={resourceIndex} className="flex items-center text-sm text-gray-700">
                    <Download className="h-3 w-3 text-teko-orange mr-3 flex-shrink-0" />
                    {resource}
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full border-teko-blue text-teko-blue hover:bg-teko-blue hover:text-white">
                Access Resources
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <section className="mb-16">
        <h2 className="text-3xl font-bold text-teko-navy mb-8 text-center">Quick Support Access</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickLinks.map((link, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-teko-light-blue rounded-lg flex items-center justify-center mx-auto mb-4">
                  <link.icon className="h-6 w-6 text-teko-blue" />
                </div>
                <CardTitle className="text-lg text-teko-navy">{link.title}</CardTitle>
                <p className="text-sm text-gray-600">{link.description}</p>
              </CardHeader>
              <CardContent>
                <p className="text-teko-blue font-medium text-sm">{link.contact}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-teko-light-blue p-8 rounded-lg mb-16">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-teko-navy mb-4">Knowledge Base Highlights</h2>
          <p className="text-gray-700 max-w-2xl mx-auto mb-8">
            Popular resources and frequently accessed materials from our comprehensive knowledge base.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-teko-navy mb-3">Getting Started Guide</h3>
              <p className="text-gray-600 mb-4 text-sm">Complete walkthrough for new fleet deployments</p>
              <Button size="sm" variant="outline" className="border-teko-orange text-teko-orange hover:bg-teko-orange hover:text-white">
                Download PDF
              </Button>
            </div>
            
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-teko-navy mb-3">Safety Certification</h3>
              <p className="text-gray-600 mb-4 text-sm">Operator safety training and certification materials</p>
              <Button size="sm" variant="outline" className="border-teko-orange text-teko-orange hover:bg-teko-orange hover:text-white">
                View Online
              </Button>
            </div>
            
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-teko-navy mb-3">Fleet Optimization</h3>
              <p className="text-gray-600 mb-4 text-sm">Best practices for maximizing fleet performance and ROI</p>
              <Button size="sm" variant="outline" className="border-teko-orange text-teko-orange hover:bg-teko-orange hover:text-white">
                Access Tools
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-3xl font-bold text-teko-navy mb-8 text-center">Industry-Specific Resources</h2>
        <div className="space-y-4">
          {[
            { industry: "Healthcare", focus: "Patient safety protocols and medical equipment integration" },
            { industry: "Education", focus: "Campus safety standards and student transportation guidelines" },
            { industry: "Government", focus: "Compliance documentation and procurement procedures" },
            { industry: "Manufacturing", focus: "Industrial safety standards and heavy-duty operations" },
            { industry: "Corporate", focus: "Executive transportation and professional service standards" },
            { industry: "Hospitality", focus: "Guest experience optimization and service excellence" }
          ].map((item, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardContent className="flex items-center justify-between p-6">
                <div>
                  <h3 className="text-lg font-semibold text-teko-navy">{item.industry} Resources</h3>
                  <p className="text-gray-600 text-sm">{item.focus}</p>
                </div>
                <Button variant="outline" size="sm" className="border-teko-blue text-teko-blue hover:bg-teko-blue hover:text-white">
                  Explore
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="text-center bg-gradient-to-r from-teko-navy to-teko-blue text-white p-8 rounded-lg">
        <h2 className="text-3xl font-bold mb-4">Need Additional Support?</h2>
        <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
          Our expert support team is available to provide personalized assistance, 
          training sessions, and customized resource development for your specific needs.
        </p>
        <div className="space-y-4">
          <div className="space-x-4">
            <Button size="lg" variant="secondary" className="bg-white text-teko-navy hover:bg-gray-100">
              Request Custom Training
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-teko-navy"
              onClick={() => window.open('https://tigongolfcarts.com/inventory', '_blank')}
            >
              Visit this site for other Medium Speed Vehicles
            </Button>
          </div>
          <div className="space-y-2">
            <p className="text-2xl font-bold">
              <a href="tel:1-844-847-9438" className="hover:text-gray-200 transition-colors">1-844-847-9438</a>
            </p>
            <p className="opacity-90">Professional Support Available 24/7</p>
            <p className="text-sm opacity-75">resources@tekomsv.com</p>
          </div>
        </div>
      </section>
    </div>
  );
}