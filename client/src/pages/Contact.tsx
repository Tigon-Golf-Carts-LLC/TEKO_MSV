import { useSEO } from '@/hooks/use-seo';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Phone, Mail, Clock, MapPin, MessageSquare, Users } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  useSEO({
    title: "Contact TEKO Medium Speed Vehicles - Professional Fleet Solutions",
    description: "Contact TEKO MSV for medium speed vehicle consultations, fleet management services, and professional transportation solutions. Call 1-800-TEKO-MSV or email info@tekomsv.com",
    keywords: "contact teko medium speed vehicles, fleet consultation, professional vehicle services, medium speed vehicle contact"
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // In a real implementation, this would send the data to the server
    alert('Thank you for your inquiry! We will contact you shortly.');
    setFormData({ name: '', email: '', phone: '', company: '', service: '', message: '' });
  };

  const contactMethods = [
    {
      icon: Phone,
      title: "Call Us",
      primary: "1-844-847-9438",
      secondary: "",
      description: "Speak directly with our fleet specialists"
    },
    {
      icon: Mail,
      title: "Email Us",
      primary: "info@tekomsv.com",
      secondary: "fleet@tekomsv.com",
      description: "Send us your questions and requirements"
    },
    {
      icon: Clock,
      title: "Business Hours",
      primary: "Monday-Friday: 8:00 AM - 6:00 PM EST",
      secondary: "Saturday: 9:00 AM - 4:00 PM EST",
      description: "Professional support when you need it"
    },
    {
      icon: MapPin,
      title: "Service Area",
      primary: "Continental United States",
      secondary: "Alaska & Hawaii (Specialized)",
      description: "Nationwide coverage and support"
    }
  ];

  const departments = [
    {
      icon: MessageSquare,
      title: "General Inquiries",
      email: "info@tekomsv.com",
      description: "Questions about our services and solutions"
    },
    {
      icon: Users,
      title: "Fleet Specialists",
      email: "fleet@tekomsv.com", 
      description: "Fleet management and vehicle consultations"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-teko-navy mb-4">Contact TEKO Medium Speed Vehicles</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Ready to explore professional medium speed vehicle solutions? Our experienced team 
          is here to help you find the perfect fleet management and transportation solutions 
          for your organization.
        </p>
      </div>

      <div className="grid lg:grid-cols-4 gap-8 mb-12">
        {contactMethods.map((method, index) => (
          <Card key={index} className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-teko-blue rounded-lg flex items-center justify-center mx-auto mb-4">
                <method.icon className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-teko-navy">{method.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {method.title === "Call Us" ? (
                <p className="font-semibold text-teko-blue">
                  <a href="tel:1-844-847-9438" className="hover:text-teko-orange transition-colors">
                    {method.primary}
                  </a>
                </p>
              ) : (
                <p className="font-semibold text-teko-blue">{method.primary}</p>
              )}
              <p className="text-gray-600">{method.secondary}</p>
              <p className="text-sm text-gray-500">{method.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-12 mb-12">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl text-teko-navy">Send Us a Message</CardTitle>
            <p className="text-gray-600">
              Complete the form below and our team will respond to your inquiry promptly.
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="company">Company/Organization</Label>
                  <Input
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="mt-1"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="service">Service Interest</Label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teko-blue focus:border-transparent"
                >
                  <option value="">Select a service...</option>
                  <option value="fleet-management">Fleet Management</option>
                  <option value="vehicle-rental">Vehicle Rental</option>
                  <option value="storage-maintenance">Storage & Maintenance</option>
                  <option value="delivery-logistics">Delivery & Logistics</option>
                  <option value="consultation">General Consultation</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <Label htmlFor="message">Message *</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className="mt-1"
                  placeholder="Please describe your medium speed vehicle needs and any specific requirements..."
                />
              </div>

              <Button 
                type="submit" 
                size="lg" 
                className="w-full bg-teko-blue hover:bg-blue-700 text-white"
              >
                Send Message
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-teko-navy">Department Contacts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {departments.map((dept, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-teko-light-blue rounded-lg flex items-center justify-center">
                    <dept.icon className="h-5 w-5 text-teko-blue" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-teko-navy">{dept.title}</h3>
                    <p className="text-teko-blue font-medium">{dept.email}</p>
                    <p className="text-sm text-gray-600">{dept.description}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-teko-light-blue">
            <CardHeader>
              <CardTitle className="text-2xl text-teko-navy">Alternative Solutions</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                Looking for additional medium speed vehicle options? 
                We recommend visiting our partner site for expanded inventory.
              </p>
              <Button 
                size="lg" 
                className="w-full border-teko-orange text-teko-orange hover:bg-teko-orange hover:text-white"
                variant="outline"
                onClick={() => window.open('https://tigongolfcarts.com/inventory', '_blank')}
              >
                Visit this site for other Medium Speed Vehicles
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <section className="text-center bg-teko-navy text-white p-8 rounded-lg">
        <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
        <p className="text-xl mb-6 opacity-90">
          Our professional team is standing by to help you find the perfect medium speed vehicle solution.
        </p>
        <div className="space-y-2">
          <p className="text-2xl font-bold">
            <a href="tel:1-844-847-9438" className="hover:text-gray-200 transition-colors">1-844-847-9438</a>
          </p>
          <p className="opacity-90">Professional consultation available now</p>
        </div>
      </section>
    </div>
  );
}