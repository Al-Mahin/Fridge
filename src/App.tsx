import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Phone, 
  MessageCircle, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Wrench, 
  Thermometer, 
  Zap, 
  Star, 
  Menu, 
  X,
  ChevronRight,
  MapPin,
  Facebook,
  Instagram,
  Twitter
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const SERVICES = [
  {
    title: "Fridge Repair",
    description: "Expert fixing for all brands and models. Cooling issues, compressor repair, and more.",
    icon: <Wrench className="w-6 h-6 text-blue-600" />,
    price: "Starting from ৳500"
  },
  {
    title: "Gas Refill",
    description: "Professional refrigerant recharging to restore optimal cooling performance.",
    icon: <Thermometer className="w-6 h-6 text-blue-600" />,
    price: "Starting from ৳1,500"
  },
  {
    title: "Maintenance",
    description: "Regular servicing to prevent breakdowns and extend your fridge's lifespan.",
    icon: <Zap className="w-6 h-6 text-blue-600" />,
    price: "Starting from ৳800"
  },
  {
    title: "Parts Replacement",
    description: "Genuine spare parts replacement with warranty for long-lasting performance.",
    icon: <ShieldCheck className="w-6 h-6 text-blue-600" />,
    price: "Market Price"
  }
];

const REVIEWS = [
  {
    name: "Rahim Ahmed",
    location: "Mohammadpur, Block C",
    comment: "Excellent service! They arrived within 2 hours and fixed my Samsung fridge's cooling issue. Very professional.",
    rating: 5
  },
  {
    name: "Selina Begum",
    location: "Kaderabad Housing",
    comment: "Very affordable and honest technicians. They explained the problem clearly before starting the work.",
    rating: 5
  },
  {
    name: "Tanvir Hasan",
    location: "Lalmatia",
    comment: "Quick gas refill service. My fridge is working like new again. Highly recommended for anyone in Mohammadpur.",
    rating: 4
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    // Simulate API call
    setTimeout(() => {
      setFormStatus("success");
      setTimeout(() => setFormStatus("idle"), 5000);
    }, 1500);
  };

  const phoneNumber = "+8801700000000"; // Placeholder
  const whatsappNumber = "8801700000000"; // Placeholder

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/80 backdrop-blur-md border-b border-slate-200 py-3 shadow-sm" : "bg-transparent py-5"}`}>
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <Wrench className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Mohammadpur<span className="text-blue-600">Repair</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Services</a>
            <a href="#benefits" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Why Us</a>
            <a href="#reviews" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Reviews</a>
            <a href="#contact" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Contact</a>
            <Button asChild className="bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-100">
              <a href={`tel:${phoneNumber}`}>
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </a>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2 text-slate-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-white border-b border-slate-200 p-4 shadow-xl md:hidden flex flex-col gap-4"
            >
              <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium p-2">Services</a>
              <a href="#benefits" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium p-2">Why Us</a>
              <a href="#reviews" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium p-2">Reviews</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium p-2">Contact</a>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <Button asChild className="bg-blue-600">
                  <a href={`tel:${phoneNumber}`}><Phone className="w-4 h-4 mr-2" /> Call</a>
                </Button>
                <Button asChild variant="outline" className="border-green-600 text-green-600 hover:bg-green-50">
                  <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">
                    <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp
                  </a>
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-40">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-200 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-100 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-100 border-none px-4 py-1 text-sm font-semibold">
                  #1 Fridge Repair in Mohammadpur
                </Badge>
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1]">
                  Quick & Reliable <br />
                  <span className="text-blue-600">Fridge Repair</span> Service
                </h1>
                <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  Don't let your food spoil! Our expert technicians provide doorstep repair, gas refill, and maintenance across Mohammadpur within 2 hours.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <Button size="lg" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-lg px-8 py-6 shadow-xl shadow-blue-200 group" asChild>
                    <a href={`tel:${phoneNumber}`}>
                      <Phone className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                      Call Now: 01700-000000
                    </a>
                  </Button>
                  <Button size="lg" variant="outline" className="w-full sm:w-auto border-green-600 text-green-600 hover:bg-green-50 text-lg px-8 py-6" asChild>
                    <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">
                      <MessageCircle className="w-5 h-5 mr-2" />
                      Book on WhatsApp
                    </a>
                  </Button>
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-slate-500 font-medium">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span>2-Hour Response</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span>Expert Technicians</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span>30-Day Warranty</span>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="flex-1 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative z-10"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                  <img 
                    src="https://picsum.photos/seed/fridge-repair/800/800" 
                    alt="Technician repairing a fridge" 
                    className="w-full h-auto object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                
                {/* Floating Stats Card */}
                <motion.div 
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4"
                >
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
                    <Star className="w-6 h-6 fill-current" />
                  </div>
                  <div>
                    <div className="text-xl font-bold">4.9/5</div>
                    <div className="text-xs text-slate-500 font-medium">1,200+ Happy Customers</div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Professional Services</h2>
            <p className="text-slate-600">We handle all major brands including Samsung, LG, Walton, Singer, Haier, and more. Quality service guaranteed.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="h-full"
              >
                <Card className="h-full border-slate-100 hover:shadow-xl transition-all duration-300 group">
                  <CardHeader>
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      {service.icon}
                    </div>
                    <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                    <CardDescription className="text-slate-500 leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-blue-600 font-bold text-lg">{service.price}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1">
              <img 
                src="https://picsum.photos/seed/repair-tools/600/600" 
                alt="Repair tools" 
                className="rounded-3xl shadow-xl"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold mb-8">Why Choose Our Service?</h2>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Fast Doorstep Service</h3>
                    <p className="text-slate-600">We understand the urgency. Our technicians reach your location in Mohammadpur within 2 hours of booking.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Certified Experts</h3>
                    <p className="text-slate-600">Our team consists of highly trained technicians with 10+ years of experience in all refrigerator brands.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                    <Zap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Affordable & Transparent</h3>
                    <p className="text-slate-600">No hidden costs. We provide a clear estimate before starting any work. Best prices in Mohammadpur.</p>
                  </div>
                </div>
              </div>

              <Button size="lg" className="mt-10 bg-blue-600" asChild>
                <a href={`tel:${phoneNumber}`}>Book a Technician Now</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Customers Say</h2>
            <div className="flex items-center justify-center gap-1 text-yellow-500 mb-2">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <p className="text-slate-600">Trusted by 1,000+ households in Mohammadpur and surrounding areas.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review, idx) => (
              <Card key={idx} className="border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-1 text-yellow-500 mb-2">
                    {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <CardTitle className="text-lg">{review.name}</CardTitle>
                  <CardDescription className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {review.location}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 italic">"{review.comment}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Capture Section */}
      <section id="contact" className="py-24 bg-blue-600 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-700 -skew-x-12 translate-x-1/4 z-0 opacity-50" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Get a Free Quote Today</h2>
              <p className="text-xl text-blue-100 mb-8">Fill out the form and our team will call you back within 15 minutes to confirm your booking.</p>
              
              <div className="space-y-4">
                <div className="flex items-center justify-center lg:justify-start gap-3">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span className="text-xl font-semibold">01700-000000</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-3">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <span className="text-xl font-semibold">WhatsApp: 01700-000000</span>
                </div>
              </div>
            </div>

            <div className="flex-1 w-full max-w-md">
              <Card className="border-none shadow-2xl">
                <CardHeader>
                  <CardTitle className="text-2xl">Book Your Service</CardTitle>
                  <CardDescription>We'll contact you shortly</CardDescription>
                </CardHeader>
                <CardContent>
                  {formStatus === "success" ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-8"
                    >
                      <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="w-10 h-10" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Request Received!</h3>
                      <p className="text-slate-600">Our team will call you within 15 minutes.</p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" placeholder="Enter your name" required className="bg-slate-50 border-slate-200" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" type="tel" placeholder="017XXXXXXXX" required className="bg-slate-50 border-slate-200" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="service">Service Type</Label>
                        <select id="service" className="w-full h-10 px-3 rounded-md border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option>Fridge Repair</option>
                          <option>Gas Refill</option>
                          <option>Servicing & Maintenance</option>
                          <option>Other</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="message">Address / Problem Details</Label>
                        <Textarea id="message" placeholder="e.g. Block C, Road 5, Mohammadpur. Fridge not cooling." className="bg-slate-50 border-slate-200" />
                      </div>
                      <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 py-6 text-lg" disabled={formStatus === "submitting"}>
                        {formStatus === "submitting" ? "Sending..." : "Book Service Now"}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-left font-semibold">How quickly can you arrive in Mohammadpur?</AccordionTrigger>
              <AccordionContent className="text-slate-600">
                Our technicians are stationed across Mohammadpur. We typically arrive at your doorstep within 1-2 hours of booking confirmation.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-left font-semibold">Do you provide a warranty on repairs?</AccordionTrigger>
              <AccordionContent className="text-slate-600">
                Yes, we provide a 30-day service warranty and manufacturer's warranty on any spare parts replaced.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-left font-semibold">What brands do you repair?</AccordionTrigger>
              <AccordionContent className="text-slate-600">
                We repair all major brands including Samsung, LG, Walton, Singer, Haier, Whirlpool, Sharp, and more.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger className="text-left font-semibold">What are your service charges?</AccordionTrigger>
              <AccordionContent className="text-slate-600">
                Our visiting and diagnosis charge is ৳300. If you proceed with the repair, this charge is adjusted with the final bill. Repair costs start from ৳500 depending on the issue.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white">
                  <Wrench className="w-5 h-5" />
                </div>
                <span className="text-xl font-bold text-white">
                  Mohammadpur<span className="text-blue-500">Repair</span>
                </span>
              </div>
              <p className="max-w-md mb-6 leading-relaxed">
                Your trusted local partner for refrigerator repair and maintenance in Mohammadpur. We provide expert service at your doorstep with genuine parts and warranty.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-blue-500 transition-colors">Home</a></li>
                <li><a href="#services" className="hover:text-blue-500 transition-colors">Services</a></li>
                <li><a href="#benefits" className="hover:text-blue-500 transition-colors">Why Us</a></li>
                <li><a href="#reviews" className="hover:text-blue-500 transition-colors">Reviews</a></li>
                <li><a href="#contact" className="hover:text-blue-500 transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Service Area</h4>
              <ul className="space-y-4 text-sm">
                <li>Mohammadpur</li>
                <li>Lalmatia</li>
                <li>Adabor</li>
                <li>Shyamoli</li>
                <li>Kaderabad Housing</li>
                <li>Basila</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-800 text-center text-xs">
            <p>© {new Date().getFullYear()} Mohammadpur Fridge Repair Service. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        <motion.a
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
          className="w-14 h-14 bg-green-500 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-green-600 transition-colors"
        >
          <MessageCircle className="w-7 h-7" />
        </motion.a>
        <motion.a
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          href={`tel:${phoneNumber}`}
          className="w-14 h-14 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-blue-700 transition-colors md:hidden"
        >
          <Phone className="w-7 h-7" />
        </motion.a>
      </div>
    </div>
  );
}
