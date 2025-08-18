import { useSEO } from '@/hooks/use-seo';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Shield, Zap, Users, Wrench } from 'lucide-react';

export default function Fleet() {
  useSEO({
    title: "Professional Medium Speed Vehicle Fleet - Commercial Grade Solutions",
    description: "Explore TEKO MSV's professional medium speed vehicle fleet featuring safety-certified, commercial-grade vehicles for all business applications with comprehensive support.",
    keywords: "medium speed vehicle fleet, commercial vehicles, professional fleet solutions, business vehicles, industrial transportation"
  });

  const fleetCategories = [
    {
      title: "Commercial Applications",
      description: "Professional-grade vehicles designed for business and commercial use",
      features: ["Enhanced safety systems", "Commercial insurance approved", "Fleet tracking ready", "Professional certifications"],
      applications: ["Campus transportation", "Business facilities", "Corporate campuses", "Industrial sites"]
    },
    {
      title: "Industrial Solutions",
      description: "Heavy-duty vehicles built for demanding industrial environments",
      features: ["Industrial-grade construction", "Enhanced durability", "Specialized configurations", "Maintenance optimization"],
      applications: ["Manufacturing facilities", "Construction sites", "Warehouse operations", "Industrial complexes"]
    },
    {
      title: "Institutional Fleet",
      description: "Reliable vehicles for educational and government institutions",
      features: ["Institutional compliance", "Safety certifications", "Budget-friendly options", "Service contracts available"],
      applications: ["Educational institutions", "Government facilities", "Healthcare systems", "Municipal operations"]
    }
  ];

  const fleetFeatures = [
    {
      icon: Shield,
      title: "Safety First",
      description: "All vehicles meet or exceed industry safety standards with comprehensive safety systems and certifications."
    },
    {
      icon: Zap,
      title: "Performance Optimized",
      description: "Engineered for optimal performance in medium speed applications with reliability and efficiency focus."
    },
    {
      icon: Users,
      title: "Professional Support",
      description: "Complete support ecosystem including training, maintenance, and ongoing technical assistance."
    },
    {
      icon: Wrench,
      title: "Service Ready",
      description: "Comprehensive service and maintenance programs to ensure maximum uptime and performance."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-teko-navy mb-4">Professional Medium Speed Vehicle Fleet</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Discover our comprehensive fleet of professional-grade medium speed vehicles, 
          designed for commercial, industrial, and institutional applications with 
          uncompromising safety and performance standards.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-12">
        {fleetFeatures.map((feature, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex-row items-center space-y-0 space-x-4">
              <div className="w-12 h-12 bg-teko-blue rounded-lg flex items-center justify-center">
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-teko-navy">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      <section className="mb-12">
        <h2 className="text-3xl font-bold text-teko-navy mb-8 text-center">Fleet Categories</h2>
        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
          {fleetCategories.map((category, index) => (
            <Card key={index} className="h-full">
              <CardHeader>
                <CardTitle className="text-teko-blue">{category.title}</CardTitle>
                <CardDescription>{category.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-teko-navy mb-2">Key Features</h4>
                  <ul className="space-y-1">
                    {category.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 bg-teko-orange rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-teko-navy mb-2">Ideal Applications</h4>
                  <div className="flex flex-wrap gap-2">
                    {category.applications.map((app, appIndex) => (
                      <Badge key={appIndex} variant="outline" className="border-teko-orange text-teko-orange">
                        {app}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-teko-light-blue p-8 rounded-lg mb-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-teko-navy mb-4">Fleet Specifications</h2>
          <p className="text-gray-700 max-w-2xl mx-auto">
            Our medium speed vehicles are engineered to meet the demanding requirements of 
            professional applications while maintaining the highest safety and performance standards.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div className="bg-white p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-teko-blue mb-2">Safety</h3>
            <p className="text-gray-600">Industry-leading safety systems and certifications</p>
          </div>
          <div className="bg-white p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-teko-blue mb-2">Performance</h3>
            <p className="text-gray-600">Optimized for medium speed professional applications</p>
          </div>
          <div className="bg-white p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-teko-blue mb-2">Reliability</h3>
            <p className="text-gray-600">Built for consistent performance and minimal downtime</p>
          </div>
          <div className="bg-white p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-teko-blue mb-2">Support</h3>
            <p className="text-gray-600">Comprehensive service and maintenance programs</p>
          </div>
        </div>
      </section>

      <section className="text-center">
        <h2 className="text-3xl font-bold text-teko-navy mb-4">Explore Fleet Solutions</h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Ready to discover the perfect medium speed vehicle solution for your organization? 
          Contact our fleet specialists for personalized consultation and recommendations.
        </p>
        <div className="space-y-4">
          <div className="space-x-4">
            <Button size="lg" className="bg-teko-blue hover:bg-blue-700 text-white">
              Request Fleet Consultation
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
          <div className="text-gray-600 space-y-1">
            <p><strong>Fleet Specialists:</strong> 1-800-TEKO-MSV (1-800-835-6678)</p>
            <p><strong>Email:</strong> fleet@tekomsv.com</p>
          </div>
        </div>
      </section>
    </div>
  );
}