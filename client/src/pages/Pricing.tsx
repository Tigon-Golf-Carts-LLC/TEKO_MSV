import { useSEO } from '@/hooks/use-seo';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Star } from 'lucide-react';

export default function Pricing() {
  useSEO({
    title: "Medium Speed Vehicle Pricing - Competitive Fleet Solutions",
    description: "Transparent pricing for TEKO MSV medium speed vehicles, fleet management services, and rental programs. Flexible daily, weekly, monthly, and long-term options available.",
    keywords: "medium speed vehicle pricing, fleet rental rates, commercial vehicle costs, professional vehicle pricing, fleet management pricing"
  });

  const rentalPlans = [
    {
      title: "Daily Rental",
      price: "$150-300",
      period: "per day",
      description: "Perfect for short-term projects and one-time events",
      features: [
        "Flexible daily scheduling",
        "No long-term commitment",
        "Full insurance coverage",
        "24/7 support included",
        "Same-day availability"
      ],
      popular: false
    },
    {
      title: "Weekly Rental", 
      price: "$800-1,500",
      period: "per week",
      description: "Ideal for medium-term projects and extended trials",
      features: [
        "Cost savings vs daily rates",
        "Flexible scheduling",
        "Comprehensive insurance",
        "Priority support",
        "Equipment training included"
      ],
      popular: true
    },
    {
      title: "Monthly Rental",
      price: "$2,500-5,000",
      period: "per month",
      description: "Best value for ongoing operations and seasonal needs",
      features: [
        "Maximum cost efficiency",
        "Maintenance included",
        "Fleet management tools",
        "Dedicated account manager",
        "Custom configuration options"
      ],
      popular: false
    }
  ];

  const servicePackages = [
    {
      title: "Basic Fleet Management",
      price: "Custom Quote",
      features: [
        "Vehicle tracking and monitoring",
        "Basic performance reporting",
        "Standard maintenance scheduling",
        "Email support",
        "Monthly reporting"
      ]
    },
    {
      title: "Professional Fleet Solutions",
      price: "Custom Quote", 
      features: [
        "Advanced fleet analytics",
        "Predictive maintenance",
        "Custom reporting dashboard",
        "Dedicated account manager",
        "24/7 phone support",
        "Training programs"
      ]
    },
    {
      title: "Enterprise Package",
      price: "Custom Quote",
      features: [
        "Complete fleet optimization",
        "Real-time performance monitoring",
        "Custom integration options",
        "Executive reporting suite",
        "Priority support",
        "On-site training and setup"
      ]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-teko-navy mb-4">Medium Speed Vehicle Pricing</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Transparent, competitive pricing for professional medium speed vehicle solutions. 
          From daily rentals to comprehensive fleet management, we offer flexible options 
          to meet your specific needs and budget.
        </p>
      </div>

      <section className="mb-16">
        <h2 className="text-3xl font-bold text-teko-navy mb-8 text-center">Vehicle Rental Pricing</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {rentalPlans.map((plan, index) => (
            <Card key={index} className={`relative ${plan.popular ? 'ring-2 ring-teko-orange' : ''}`}>
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-teko-orange text-white">
                  <Star className="w-3 h-3 mr-1" />
                  Most Popular
                </Badge>
              )}
              <CardHeader className="text-center">
                <CardTitle className="text-2xl text-teko-navy">{plan.title}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-teko-blue">{plan.price}</span>
                  <span className="text-gray-600 ml-2">{plan.period}</span>
                </div>
                <p className="text-gray-600 mt-2">{plan.description}</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className="w-full bg-teko-blue hover:bg-blue-700 text-white"
                  size="lg"
                >
                  Get Quote
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-3xl font-bold text-teko-navy mb-8 text-center">Fleet Management Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {servicePackages.map((pkg, index) => (
            <Card key={index} className="h-full">
              <CardHeader className="text-center">
                <CardTitle className="text-xl text-teko-navy">{pkg.title}</CardTitle>
                <div className="mt-4">
                  <span className="text-2xl font-bold text-teko-blue">{pkg.price}</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {pkg.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="h-4 w-4 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  variant="outline"
                  className="w-full border-teko-blue text-teko-blue hover:bg-teko-blue hover:text-white"
                >
                  Request Consultation
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-teko-light-blue p-8 rounded-lg mb-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-teko-navy mb-4">Additional Services</h2>
          <p className="text-gray-700 max-w-2xl mx-auto">
            Comprehensive support services to maximize the value of your medium speed vehicle investment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg text-center">
            <h3 className="text-lg font-semibold text-teko-navy mb-2">Storage Services</h3>
            <p className="text-2xl font-bold text-teko-blue mb-2">$150-500</p>
            <p className="text-sm text-gray-600">per month</p>
            <p className="text-xs text-gray-500 mt-2">Climate-controlled facilities</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg text-center">
            <h3 className="text-lg font-semibold text-teko-navy mb-2">Delivery Service</h3>
            <p className="text-2xl font-bold text-teko-blue mb-2">$200-800</p>
            <p className="text-sm text-gray-600">per delivery</p>
            <p className="text-xs text-gray-500 mt-2">Based on distance and complexity</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg text-center">
            <h3 className="text-lg font-semibold text-teko-navy mb-2">Training Programs</h3>
            <p className="text-2xl font-bold text-teko-blue mb-2">$500-1,500</p>
            <p className="text-sm text-gray-600">per session</p>
            <p className="text-xs text-gray-500 mt-2">Operator certification included</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg text-center">
            <h3 className="text-lg font-semibold text-teko-navy mb-2">Maintenance</h3>
            <p className="text-2xl font-bold text-teko-blue mb-2">Included</p>
            <p className="text-sm text-gray-600">monthly+</p>
            <p className="text-xs text-gray-500 mt-2">With monthly rental plans</p>
          </div>
        </div>
      </section>

      <section className="text-center">
        <h2 className="text-3xl font-bold text-teko-navy mb-4">Ready for a Custom Quote?</h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Every organization has unique needs. Contact our specialists for a personalized 
          quote that fits your specific requirements and budget.
        </p>
        <div className="space-y-4">
          <div className="space-x-4">
            <Button size="lg" className="bg-teko-blue hover:bg-blue-700 text-white">
              Get Custom Quote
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
            <p><strong>Pricing Specialists:</strong> 1-800-TEKO-MSV (1-800-835-6678)</p>
            <p><strong>Email:</strong> pricing@tekomsv.com</p>
            <p className="text-sm text-gray-500">All prices subject to availability and location. Custom quotes available for volume orders.</p>
          </div>
        </div>
      </section>
    </div>
  );
}