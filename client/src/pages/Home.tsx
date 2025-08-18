import { useState } from 'react';
import { ExternalLink, Settings, Leaf, CheckCircle, FileText, Wrench, Edit, Users, Mail, Phone, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { useSEO } from '@/hooks/use-seo';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('');
  const { toast } = useToast();
  
  useSEO({
    title: "TEKO Medium Speed Vehicles - Coming Soon | Professional MSV Solutions",
    description: "TEKO Medium Speed Vehicles - Professional medium speed vehicle solutions coming soon. Industry-leading MSV technology and services for your business needs.",
    keywords: "teko medium speed vehicles, medium speed vehicles, TEKO MSV, commercial vehicles, fleet solutions",
    canonical: "https://tekomsv.com"
  });

  const handleSubscription = (e: React.FormEvent) => {
    e.preventDefault();
    // Show success message
    toast({
      title: "Thank you for your interest!",
      description: "We'll notify you when TEKO MSV launches.",
    });
    setEmail('');
    setInterest('');
  };

  const TekoLogo = () => (
    <div className="inline-flex items-center space-x-2 bg-white bg-opacity-10 backdrop-blur-sm rounded-lg px-6 py-4">
      <span className="text-4xl lg:text-5xl font-bold text-white">TEKO</span>
      <span className="text-4xl lg:text-5xl font-bold text-teko-orange">MSV</span>
    </div>
  );

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-teko-blue to-teko-navy py-20 lg:py-32">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            {/* Logo Display */}
            <div className="mb-8">
              <TekoLogo />
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
              TEKO Medium Speed Vehicles
              <span className="block text-teko-orange text-2xl lg:text-3xl mt-2">Coming Soon</span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Professional medium speed vehicle solutions are on the horizon. 
              TEKO MSV is developing innovative fleet solutions for modern business needs.
            </p>
            
            <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
              <Button asChild size="lg" className="bg-teko-orange hover:bg-orange-600 !text-blue-800 font-semibold transform hover:scale-105 transition-all duration-200">
                <a href="https://tigongolfcarts.com/inventory" target="_blank" rel="noopener noreferrer" className="!text-blue-800">
                  <ExternalLink className="mr-3 h-5 w-5" />
                  Visit this site for other Medium Speed Vehicles
                </a>
              </Button>
              
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-teko-blue">
                <a href="#about">Learn More About TEKO MSV</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              About TEKO Medium Speed Vehicles
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Leading innovation in medium speed vehicle technology and fleet solutions
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Innovation in Motion</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                TEKO Medium Speed Vehicles represents the next generation of professional fleet solutions. 
                Our commitment to excellence drives us to develop cutting-edge medium speed vehicle technology 
                that meets the evolving needs of modern businesses and organizations.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                With a focus on reliability, efficiency, and sustainability, TEKO MSV is positioned to 
                revolutionize the medium speed vehicle industry through innovative engineering and 
                customer-centric design principles.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-teko-orange rounded-full flex items-center justify-center">
                      <Settings className="text-white w-4 h-4" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-gray-900">Advanced Engineering</h4>
                    <p className="text-gray-600 text-sm">Cutting-edge vehicle technology</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-teko-blue rounded-full flex items-center justify-center">
                      <Leaf className="text-white w-4 h-4" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-gray-900">Sustainable Solutions</h4>
                    <p className="text-gray-600 text-sm">Environmentally conscious design</p>
                  </div>
                </div>
              </div>
            </div>
            
            <Card className="bg-gradient-to-br from-gray-50 to-gray-100">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Coming Soon Features</h3>
                <ul className="space-y-4">
                  <li className="flex items-center">
                    <CheckCircle className="text-teko-orange mr-3 h-5 w-5" />
                    <span className="text-gray-700">Professional Fleet Management Solutions</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-teko-orange mr-3 h-5 w-5" />
                    <span className="text-gray-700">Advanced Safety Technology Integration</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-teko-orange mr-3 h-5 w-5" />
                    <span className="text-gray-700">Customizable Vehicle Configurations</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-teko-orange mr-3 h-5 w-5" />
                    <span className="text-gray-700">Comprehensive Service & Support</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-teko-orange mr-3 h-5 w-5" />
                    <span className="text-gray-700">Industry-Leading Warranty Programs</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Policies Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Corporate Policies & Guidelines
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive policies ensuring transparency, quality, and professional service standards
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* General Policies */}
            <Card className="hover:shadow-lg transition-shadow duration-200">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-teko-blue rounded-lg flex items-center justify-center mb-4">
                  <FileText className="text-white h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">General Policies</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li><a href="/policies/terms-conditions" className="hover:text-teko-blue transition-colors">Terms & Conditions</a></li>
                  <li><a href="/policies/return-policy" className="hover:text-teko-blue transition-colors">Return Policy</a></li>
                  <li><a href="/policies/privacy-policy" className="hover:text-teko-blue transition-colors">Privacy Policy</a></li>
                </ul>
              </CardContent>
            </Card>
            
            {/* Service Policies */}
            <Card className="hover:shadow-lg transition-shadow duration-200">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-teko-orange rounded-lg flex items-center justify-center mb-4">
                  <Wrench className="text-white h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Service Policies</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li><a href="/service-policies/delivery-policy" className="hover:text-teko-blue transition-colors">Delivery Policy</a></li>
                  <li><a href="/service-policies/rental-policy" className="hover:text-teko-blue transition-colors">Rental Policy</a></li>
                  <li><a href="/service-policies/storage-policy" className="hover:text-teko-blue transition-colors">Storage Policy</a></li>
                </ul>
              </CardContent>
            </Card>
            
            {/* Content Policies */}
            <Card className="hover:shadow-lg transition-shadow duration-200">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-teko-gray rounded-lg flex items-center justify-center mb-4">
                  <Edit className="text-white h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Content Policies</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li><a href="/content-policies/publishing-policy" className="hover:text-teko-blue transition-colors">Publishing Policy</a></li>
                  <li><a href="/content-policies/feedback-policy" className="hover:text-teko-blue transition-colors">Feedback Policy</a></li>
                  <li><a href="/content-policies/corrections-policy" className="hover:text-teko-blue transition-colors">Corrections Policy</a></li>
                </ul>
              </CardContent>
            </Card>
            
            {/* Work Policies */}
            <Card className="hover:shadow-lg transition-shadow duration-200">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-teko-navy rounded-lg flex items-center justify-center mb-4">
                  <Users className="text-white h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Work Policies</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li><a href="/work-policies/diversity-policy" className="hover:text-teko-blue transition-colors">Diversity Policy</a></li>
                  <li><a href="/work-policies/ethics-policy" className="hover:text-teko-blue transition-colors">Ethics Policy</a></li>
                  <li><a href="/work-policies/staffing-report" className="hover:text-teko-blue transition-colors">Staffing Report</a></li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-teko-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Get Ready for TEKO MSV
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Stay informed about our upcoming launch and be the first to experience 
              professional medium speed vehicle solutions
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-teko-orange rounded-lg flex items-center justify-center">
                      <Mail className="text-white h-5 w-5" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-white">Email</h4>
                    <p className="text-blue-100">info@tekomsv.com</p>
                    <p className="text-blue-100">support@tekomsv.com</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-teko-orange rounded-lg flex items-center justify-center">
                      <Phone className="text-white h-5 w-5" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-white">Phone</h4>
                    <p className="text-blue-100">
                      <a href="tel:1-844-847-9438" className="hover:text-teko-orange transition-colors">1-844-847-9438</a>
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-teko-orange rounded-lg flex items-center justify-center">
                      <Clock className="text-white h-5 w-5" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-white">Business Hours</h4>
                    <p className="text-blue-100">Monday - Friday: 8:00 AM - 6:00 PM EST</p>
                    <p className="text-blue-100">Saturday: 9:00 AM - 4:00 PM EST</p>
                  </div>
                </div>
              </div>
            </div>
            
            <Card className="bg-white bg-opacity-10 backdrop-blur-sm border-white border-opacity-20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-white mb-6">Stay Updated</h3>
                <p className="text-blue-100 mb-6">
                  Subscribe to receive updates about our launch, product announcements, and industry insights.
                </p>
                
                <form className="space-y-4" onSubmit={handleSubscription}>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-white mb-2">Email Address</label>
                    <Input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-white bg-opacity-20 border-white border-opacity-30 text-white placeholder-blue-200 focus:ring-teko-orange focus:border-transparent"
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="interest" className="block text-sm font-medium text-white mb-2">Primary Interest</label>
                    <Select value={interest} onValueChange={setInterest}>
                      <SelectTrigger className="bg-white bg-opacity-20 border-white border-opacity-30 text-white focus:ring-teko-orange focus:border-transparent">
                        <SelectValue placeholder="Select your interest" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fleet">Fleet Solutions</SelectItem>
                        <SelectItem value="rental">Vehicle Rental</SelectItem>
                        <SelectItem value="purchase">Vehicle Purchase</SelectItem>
                        <SelectItem value="partnership">Business Partnership</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <Button type="submit" className="w-full bg-teko-orange hover:bg-orange-600 text-white font-semibold">
                    Subscribe for Updates
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
