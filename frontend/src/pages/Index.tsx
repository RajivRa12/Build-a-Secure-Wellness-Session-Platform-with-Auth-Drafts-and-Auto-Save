import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Shield, Cpu, Globe, Sparkles, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Index() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsLoaded(true);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleGetStarted = () => {
    navigate('/login');
  };

  const handleLearnMore = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleContact = () => {
    window.open('mailto:contact@advance.com', '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-purple-500/5 relative overflow-hidden">
      {/* Animated background gradient */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(139, 92, 246, 0.15), transparent 40%)`
        }}
      />
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-20">
        <div className="h-full w-full bg-[radial-gradient(circle_500px_at_50%_200px,rgba(139,92,246,0.3),transparent)]" />
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between p-6 lg:px-8">
        <div className={`flex items-center space-x-2 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
            Advance
          </span>
        </div>
        
        <div className={`hidden md:flex items-center space-x-8 transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
          <Link to="/features" className="text-foreground/80 hover:text-foreground transition-colors">Features</Link>
          <a href="#technology" className="text-foreground/80 hover:text-foreground transition-colors">Technology</a>
          <a href="#solutions" className="text-foreground/80 hover:text-foreground transition-colors">Solutions</a>
          <Button variant="outline" size="sm" onClick={handleContact}>Contact</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
        <div className={`transition-all duration-1000 delay-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary mb-6">
            <Zap className="w-3 h-3 mr-2" />
            Next-Generation Technology
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6">
            <span className="bg-gradient-to-r from-foreground via-foreground to-primary bg-clip-text text-transparent">
              Advanced
            </span>
            <br />
            <span className="bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
              Solutions
            </span>
          </h1>
          
          <p className="text-xl text-foreground/70 max-w-2xl mb-8 leading-relaxed">
            Pushing the boundaries of what's possible with cutting-edge technology, 
            innovative design, and advanced engineering solutions for tomorrow's challenges.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="group bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90"
              onClick={handleGetStarted}
            >
              Get Started
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" onClick={handleLearnMore}>
              Learn More
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <ChevronDown className="w-6 h-6 text-foreground/50 animate-bounce" />
        </div>
      </main>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Advanced <span className="text-primary">Capabilities</span>
            </h2>
            <p className="text-foreground/70 max-w-2xl mx-auto">
              Discover the cutting-edge features that set us apart from the competition
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Cpu,
                title: "AI-Powered Processing",
                description: "Advanced machine learning algorithms that adapt and evolve with your needs"
              },
              {
                icon: Shield,
                title: "Enterprise Security",
                description: "Military-grade encryption and security protocols to protect your data"
              },
              {
                icon: Globe,
                title: "Global Infrastructure",
                description: "Worldwide network of servers ensuring lightning-fast performance"
              },
              {
                icon: Zap,
                title: "Real-time Analytics",
                description: "Instant insights and data processing for immediate decision making"
              },
              {
                icon: Sparkles,
                title: "Advanced Automation",
                description: "Intelligent workflows that streamline complex processes automatically"
              },
              {
                icon: ArrowRight,
                title: "Seamless Integration",
                description: "Connect with any system or platform using our advanced API technology"
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className="group p-6 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-purple-600/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-foreground/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section id="technology" className="relative z-10 py-20 px-6 bg-gradient-to-r from-card/30 to-card/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Built on <span className="text-primary">Advanced Technology</span>
          </h2>
          <p className="text-xl text-foreground/70 mb-12 max-w-2xl mx-auto">
            Our platform leverages the latest technological innovations to deliver 
            unparalleled performance, scalability, and reliability.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { label: "99.99%", desc: "Uptime Guarantee" },
              { label: "<100ms", desc: "Response Time" },
              { label: "Enterprise", desc: "Grade Security" }
            ].map((stat, index) => (
              <div key={index} className="p-6">
                <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">{stat.label}</div>
                <div className="text-foreground/70">{stat.desc}</div>
              </div>
            ))}
          </div>
          
          <Button
            size="lg"
            className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90"
            onClick={() => navigate('/login')}
          >
            Explore Technology Stack
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-6 h-6 rounded bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center">
                <Sparkles className="w-3 h-3 text-white" />
              </div>
              <span className="font-semibold">Advance</span>
            </div>
            
            <div className="flex space-x-6 text-sm text-foreground/70">
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="hover:text-foreground transition-colors">Support</a>
            </div>
          </div>
          
          <div className="border-t border-border/30 mt-8 pt-8 text-center text-sm text-foreground/50">
            © 2024 Advance. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
