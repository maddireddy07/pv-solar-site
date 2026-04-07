import { Link } from "react-router-dom";
import { Sun, Zap, Shield, TrendingDown, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import ReviewForm from "@/components/ReviewForm";
import ReviewsList from "@/components/ReviewsList";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import heroImg from "@/assets/hero-solar.jpg";
import residentialImg from "@/assets/project-residential.jpg";
import commercialImg from "@/assets/project-commercial.jpg";
import streetlightImg from "@/assets/project-streetlight.jpg";
import waterpumpImg from "@/assets/project-waterpump.jpg";

const services = [
  { icon: Zap, title: "On-Grid Solar", desc: "Grid-tied systems that reduce your electricity bills and earn credits through net metering." },
  { icon: Shield, title: "Off-Grid Solar", desc: "Independent power systems for remote locations with battery backup for 24/7 energy." },
  { icon: Sun, title: "Solar Street Lighting", desc: "Smart, autonomous street lighting solutions powered entirely by solar energy." },
  { icon: TrendingDown, title: "Solar Water Pumping", desc: "Cost-effective solar-powered pumping systems for agriculture and water supply." },
  { icon: Shield, title: "Solar Fencing", desc: "Protect your property with solar-powered electric fencing — efficient and eco-friendly security." },
  { icon: Zap, title: "Materials Supply", desc: "Quality solar panels, inverters, batteries, and accessories supplied for all project needs." },
];

const benefits = [
  "Reduce electricity costs by up to 90%",
  "25+ year system lifespan",
  "Government subsidies available",
  "Zero carbon emissions",
  "Low maintenance costs",
  "Increase property value",
];

const projects = [
  { img: residentialImg, title: "Residential 10kW System", location: "Green Valley Estate" },
  { img: commercialImg, title: "Commercial 100kW Plant", location: "Industrial Park" },
  { img: streetlightImg, title: "Solar Street Lighting", location: "City Boulevard" },
  { img: waterpumpImg, title: "Agricultural Pumping", location: "Sunrise Farms" },
];


const Index = () => (
  <Layout>
    {/* Hero */}
    <section className="relative min-h-[90vh] flex items-center hero-gradient overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImg} alt="Solar panels installation" width={1920} height={1080} className="w-full h-full object-cover opacity-20" />
      </div>
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-3xl fade-up">
          <span className="inline-block px-4 py-1.5 rounded-full border border-primary-foreground/20 text-primary-foreground/80 text-xs font-semibold tracking-wider uppercase mb-6">
            Trusted Solar Energy Partner
          </span>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
            Power Your Future with{" "}
            <span className="text-accent">Smart Solar Solutions</span>
          </h1>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl leading-relaxed">
            End-to-end solar power solutions for homes and businesses. Save money, protect the environment, and achieve energy independence.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button variant="hero" size="lg" asChild>
              <a href="tel:8099922999">
                Contact Us <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </Button>
            <Button variant="hero-outline" size="lg" asChild>
              <Link to="/projects">View Our Work</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>

    {/* Services */}
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading badge="Our Services" title="Complete Solar Energy Solutions" description="From design to installation and maintenance, we handle every aspect of your solar journey." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div key={i} className={`card-hover rounded-xl border border-border p-6 bg-card fade-up fade-up-delay-${i + 1}`}>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <s.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Benefits */}
    <section className="py-20 lg:py-28 bg-warm">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeading badge="Why Solar?" title="Benefits of Going Solar" description="Switching to solar energy is the smartest investment for your home or business." center={false} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {benefits.map((b, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
            <Button className="mt-8" size="lg" asChild>
              <Link to="/services">Learn More <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-primary rounded-2xl p-6 text-primary-foreground">
              <div className="text-4xl font-heading font-bold">500+</div>
              <div className="text-sm text-primary-foreground/80 mt-1">Installations Completed</div>
            </div>
            <div className="bg-secondary rounded-2xl p-6 text-secondary-foreground">
              <div className="text-4xl font-heading font-bold">10MW+</div>
              <div className="text-sm text-secondary-foreground/80 mt-1">Capacity Installed</div>
            </div>
            <div className="bg-accent rounded-2xl p-6 text-accent-foreground">
              <div className="text-4xl font-heading font-bold">98%</div>
              <div className="text-sm text-accent-foreground/80 mt-1">Client Satisfaction</div>
            </div>
            <div className="bg-card border border-border rounded-2xl p-6">
              <div className="text-4xl font-heading font-bold text-primary">15+</div>
              <div className="text-sm text-muted-foreground mt-1">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Featured Projects */}
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading badge="Our Work" title="Featured Projects" description="See the impact of our solar installations across residential, commercial, and agricultural sectors." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((p, i) => (
            <div key={i} className="group rounded-xl overflow-hidden card-hover">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={p.img} alt={p.title} loading="lazy" width={800} height={600} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-4 bg-card border border-t-0 border-border rounded-b-xl">
                <h3 className="font-heading font-semibold text-sm">{p.title}</h3>
                <p className="text-muted-foreground text-xs mt-1">{p.location}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Button variant="outline" size="lg" asChild>
            <Link to="/projects">View All Projects <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-20 lg:py-28 bg-warm">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading badge="Testimonials" title="What Our Clients Say" />
        <ReviewsList />
        <div className="max-w-md mx-auto mt-12">
          <ReviewForm />
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20 lg:py-28 hero-gradient">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
          Ready to Go Solar?
        </h2>
        <p className="text-primary-foreground/80 max-w-lg mx-auto mb-8">
          Get a free consultation and custom solar design for your property. Start saving on energy costs today.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button variant="hero" size="lg" asChild>
            <a href="https://wa.me/918099922999?text=Hi%2C%20I'm%20interested%20in%20PV%20Solar%20Solutions.%20Please%20share%20details%20about%20installation%2C%20pricing%2C%20and%20available%20services." target="_blank" rel="noopener noreferrer">
              Message on WhatsApp
            </a>
          </Button>
          <Button variant="hero-outline" size="lg" asChild>
            <Link to="/contact">Book a Call</Link>
          </Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default Index;
