import { useSEO } from '@/hooks/use-seo';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Truck, Settings, Shield, Clock, MapPin, Users } from 'lucide-react';

export default function Services() {
  useSEO({
    title: "Professional Medium Speed Vehicle Services - Fleet Management & Rental",
    description: "Comprehensive medium speed vehicle services including fleet management, rental programs, storage, delivery, and maintenance. Professional solutions for commercial applications nationwide.",
    keywords: "medium speed vehicle services, fleet management, vehicle rental, commercial vehicle solutions, professional transportation services"
  });

  const services = [
    {
      icon: Truck,
      title: "Fleet Management Solutions",
      description: "Comprehensive fleet management including tracking, performance monitoring, and optimization strategies for maximum operational efficiency.",
      features: ["Vehicle tracking and monitoring", "Performance analytics", "Cost optimization", "Regulatory compliance management"]
    },
    {
      icon: Settings,
      title: "Vehicle Rental Programs",
      description: "Flexible rental options from daily to long-term contracts, with professional-grade medium speed vehicles for all applications.",
      features: ["Daily, weekly, monthly rentals", "Long-term lease options", "Fleet deployment services", "Custom rental agreements"]
    },
    {
      icon: Shield,
      title: "Storage & Maintenance",
      description: "Secure storage facilities with climate control and comprehensive maintenance programs to keep your fleet in optimal condition.",
      features: ["Climate-controlled storage", "24/7 security monitoring", "Preventive maintenance", "Emergency repair services"]
    },
    {
      icon: Clock,
      title: "Delivery Coordination",
      description: "Professional delivery services with white-glove setup, training, and coordination for seamless fleet deployment.",
      features: ["Nationwide delivery network", "White-glove setup service", "Operator training programs", "Installation coordination"]
    },
    {
      icon: MapPin,
      title: "Logistics Solutions",
      description: "Strategic logistics planning for optimal vehicle placement, route optimization, and operational efficiency.",
      features: ["Route optimization", "Strategic positioning", "Supply chain integration", "Performance monitoring"]
    },
    {
      icon: Users,
      title: "Training & Support",
      description: "Comprehensive training programs and ongoing support to ensure safe, efficient operation of your medium speed vehicle fleet.",
      features: ["Operator certification", "Safety training programs", "Technical support", "Performance coaching"]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-teko-navy mb-4">Professional Medium Speed Vehicle Services</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Comprehensive solutions for all your medium speed vehicle needs, from fleet management 
          to rental services, delivered with professional excellence across the United States.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {services.map((service, index) => (
          <Card key={index} className="h-full hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-teko-blue rounded-lg flex items-center justify-center mb-4">
                <service.icon className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-teko-navy">{service.title}</CardTitle>
              <CardDescription className="text-gray-600">
                {service.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-700">
                    <div className="w-1.5 h-1.5 bg-teko-orange rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      <section className="bg-teko-light-blue p-8 rounded-lg mb-12">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-teko-navy mb-4">Why Choose TEKO MSV Services?</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-xl font-semibold text-teko-blue mb-2">Professional Excellence</h3>
              <p className="text-gray-700">Industry-leading expertise with certified professionals and proven methodologies.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-teko-blue mb-2">Nationwide Coverage</h3>
              <p className="text-gray-700">Complete service availability across the continental United States with regional specialists.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-teko-blue mb-2">Custom Solutions</h3>
              <p className="text-gray-700">Tailored services designed to meet your specific operational requirements and objectives.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="text-center">
        <h2 className="text-3xl font-bold text-teko-navy mb-4">Ready to Optimize Your Fleet?</h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Contact our experienced team to discuss your medium speed vehicle needs and discover 
          how our comprehensive services can enhance your operations.
        </p>
        <div className="space-y-4">
          <div className="space-x-4">
            <Button size="lg" className="bg-teko-blue hover:bg-blue-700 text-white">
              Request Service Consultation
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
            <p><strong>Phone:</strong> <a href="tel:1-844-847-9438" className="hover:text-teko-blue transition-colors">1-844-847-9438</a></p>
            <p><strong>Email:</strong> info@tekomsv.com</p>
          </div>
        </div>
      </section>
    </div>
  );
}