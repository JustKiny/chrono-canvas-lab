import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { toast } from "sonner";
import { Menu, X, Mail, Phone, MapPin, ArrowRight, Zap, Globe, Shield } from "lucide-react";

const Index = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [api, setApi] = useState<CarouselApi>();
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  // Auto-play functionality
  useEffect(() => {
    if (!api) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 4000); // Change slide every 4 seconds

    return () => clearInterval(interval);
  }, [api]);

  const onSubmit = (data: any) => {
    console.log("Form submitted:", data);
    toast.success("Message sent successfully! We'll get back to you soon.");
    reset();
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <nav className="fixed top-0 w-full z-50 glass-effect">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="text-2xl font-bold gradient-text">ALTINNOVA</div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {["who-we-are", "our-approach", "our-work", "consulting", "contact"].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="text-foreground hover:text-primary transition-colors capitalize"
                >
                  {section.replace("-", " ")}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-foreground"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-card border-t border-border">
              <div className="px-4 py-2 space-y-2">
                {["who-we-are", "our-approach", "our-work", "consulting", "contact"].map((section) => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className="block w-full text-left text-foreground hover:text-primary transition-colors capitalize py-2"
                  >
                    {section.replace("-", " ")}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section with Carousel */}
      <section className="min-h-screen overflow-hidden pt-16">
        <Carousel className="h-screen" opts={{ loop: true, align: "start" }} setApi={setApi}>
          <CarouselContent className="h-full -ml-0">
            <CarouselItem className="h-full pl-0">
              <div className="relative h-full flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-card"></div>
                <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
                
                <div className="container mx-auto px-4 text-center relative z-10">
                  <div className="max-w-4xl mx-auto">
                    <h1 className="text-6xl md:text-8xl font-bold mb-6">
                      <span className="gradient-text glow-text">Turning Innovation</span>
                      <br />
                      <span className="text-foreground">into Impact</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                      Accelerating digital and renewable solutions for inclusive growth
                    </p>
                    <Button
                      onClick={() => scrollToSection("our-work")}
                      size="lg"
                      className="glow-border group"
                    >
                      Explore Our Work
                      <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute top-20 right-10 animate-pulse">
                  <Zap className="text-primary" size={40} />
                </div>
                <div className="absolute bottom-20 left-10 animate-pulse delay-500">
                  <Globe className="text-secondary" size={32} />
                </div>
                <div className="absolute top-1/2 right-20 animate-pulse delay-1000">
                  <Shield className="text-accent" size={28} />
                </div>
              </div>
            </CarouselItem>

            <CarouselItem className="h-full pl-0">
              <div className="relative h-full flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-background to-purple-900/20"></div>
                <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
                
                <div className="container mx-auto px-4 text-center relative z-10">
                  <div className="max-w-4xl mx-auto">
                    <h1 className="text-6xl md:text-8xl font-bold mb-6">
                      <span className="gradient-text glow-text">Digital</span>
                      <br />
                      <span className="text-foreground">Transformation</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                      Leading organizations through comprehensive digital evolution with cutting-edge technology
                    </p>
                    <Button
                      onClick={() => scrollToSection("consulting")}
                      size="lg"
                      className="glow-border group"
                    >
                      Learn More
                      <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>

                {/* Different Floating Elements */}
                <div className="absolute top-20 left-10 animate-pulse">
                  <Globe className="text-blue-400" size={40} />
                </div>
                <div className="absolute bottom-20 right-10 animate-pulse delay-500">
                  <Zap className="text-purple-400" size={32} />
                </div>
              </div>
            </CarouselItem>

            <CarouselItem className="h-full pl-0">
              <div className="relative h-full flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-green-900/20 via-background to-teal-900/20"></div>
                <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
                
                <div className="container mx-auto px-4 text-center relative z-10">
                  <div className="max-w-4xl mx-auto">
                    <h1 className="text-6xl md:text-8xl font-bold mb-6">
                      <span className="gradient-text glow-text">Sustainable</span>
                      <br />
                      <span className="text-foreground">Innovation</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                      Creating environmentally conscious solutions for climate, energy, and food security
                    </p>
                    <Button
                      onClick={() => scrollToSection("our-work")}
                      size="lg"
                      className="glow-border group"
                    >
                      Get Started
                      <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>

                {/* Nature-themed Floating Elements */}
                <div className="absolute top-20 right-10 animate-pulse">
                  <div className="text-green-400 text-4xl">🌱</div>
                </div>
                <div className="absolute bottom-20 left-10 animate-pulse delay-500">
                  <div className="text-teal-400 text-3xl">🌍</div>
                </div>
              </div>
            </CarouselItem>
          </CarouselContent>
          
          <CarouselPrevious className="left-4 bg-background/80 border-border/50 hover:bg-background" />
          <CarouselNext className="right-4 bg-background/80 border-border/50 hover:bg-background" />
        </Carousel>
      </section>

      {/* Who We Are Section */}
      <section id="who-we-are" className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
            Who We Are
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="glass-effect border-border/20 hover:glow-border transition-all duration-300">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-4 text-primary">Grassroots Innovation</h3>
                <p className="text-muted-foreground leading-relaxed">
                  ALTINNOVA is a grassroots, social entrepreneurship organization supporting scalable solutions 
                  in climate, health, energy, and food security. We believe in the power of innovation to create 
                  meaningful change at the community level.
                </p>
              </CardContent>
            </Card>
            
            <Card className="glass-effect border-border/20 hover:glow-border transition-all duration-300">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-4 text-secondary">Innovation Partnership</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We are open to innovation ideas and actively support commercially viable and sustainable 
                  enterprises. Our approach focuses on creating partnerships that drive both social impact 
                  and economic sustainability.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section id="our-approach" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
            Our Approach
          </h2>
          
          <div className="max-w-4xl mx-auto space-y-8">
            <Card className="glass-effect border-border/20">
              <CardContent className="p-8">
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Our focus on innovation, technology, and business model enables us to create customer-centric, 
                  scalable solutions that address real-world challenges. We combine cutting-edge technology with 
                  sustainable business practices to drive meaningful impact.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We emphasize our commitment to gender equity and women's economic empowerment, ensuring that 
                  our innovations create opportunities for all members of society to participate in and benefit 
                  from the digital transformation.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Work Section */}
      <section id="our-work" className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
            Our Work
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              { title: "Renewable Energy", icon: "⚡", desc: "Clean energy solutions for sustainable development" },
              { title: "Climate Solutions", icon: "🌍", desc: "Innovative approaches to climate adaptation" },
              { title: "Food Security", icon: "🌱", desc: "Technology-driven agricultural innovations" },
              { title: "Digital Health", icon: "🏥", desc: "Healthcare technology for better outcomes" }
            ].map((item, index) => (
              <Card key={index} className="glass-effect border-border/20 hover:glow-border transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-semibold mb-2 text-primary group-hover:gradient-text transition-all">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Consulting Section */}
      <section id="consulting" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
            Digital Transformation Consulting
          </h2>
          
          <div className="max-w-4xl mx-auto">
            <Card className="glass-effect border-border/20">
              <CardContent className="p-8 text-center">
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  We provide comprehensive digital transformation consulting services to help organizations 
                  leverage technology for sustainable growth and social impact.
                </p>
                <div className="grid md:grid-cols-3 gap-6 mt-8">
                  {["Strategy", "Implementation", "Optimization"].map((service, index) => (
                    <div key={index} className="text-center">
                      <div className="text-2xl font-bold text-primary mb-2">{service}</div>
                      <p className="text-sm text-muted-foreground">Expert guidance for digital excellence</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
            Contact Us
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <Card className="glass-effect border-border/20">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div>
                    <Input
                      placeholder="Your Name"
                      {...register("name", { required: "Name is required" })}
                      className="bg-background/50"
                    />
                    {errors.name && (
                      <p className="text-destructive text-sm mt-1">{errors.name.message as string}</p>
                    )}
                  </div>
                  
                  <div>
                    <Input
                      type="email"
                      placeholder="Your Email"
                      {...register("email", { 
                        required: "Email is required",
                        pattern: {
                          value: /^\S+@\S+$/i,
                          message: "Invalid email address"
                        }
                      })}
                      className="bg-background/50"
                    />
                    {errors.email && (
                      <p className="text-destructive text-sm mt-1">{errors.email.message as string}</p>
                    )}
                  </div>
                  
                  <div>
                    <Textarea
                      placeholder="Your Message"
                      rows={4}
                      {...register("message", { required: "Message is required" })}
                      className="bg-background/50"
                    />
                    {errors.message && (
                      <p className="text-destructive text-sm mt-1">{errors.message.message as string}</p>
                    )}
                  </div>
                  
                  <Button type="submit" className="w-full glow-border">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-8">
              <Card className="glass-effect border-border/20">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <Mail className="text-primary" size={24} />
                    <div>
                      <h3 className="font-semibold">Email</h3>
                      <p className="text-muted-foreground">info@altinnova.ke</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="glass-effect border-border/20">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <Phone className="text-primary" size={24} />
                    <div>
                      <h3 className="font-semibold">Phone</h3>
                      <p className="text-muted-foreground">+254727717835</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="glass-effect border-border/20">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <MapPin className="text-primary" size={24} />
                    <div>
                      <h3 className="font-semibold">Address</h3>
                      <p className="text-muted-foreground">Ongata Mall, Ongata Rongai<br />P.O Box 266 - 00511<br />Ongata Rongai, Kenya</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="text-2xl font-bold gradient-text mb-4">ALTINNOVA</div>
          <p className="text-muted-foreground">
            © 2024 ALTINNOVA. All rights reserved. Turning Innovation into Impact.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
