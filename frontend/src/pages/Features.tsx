import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Sparkles, 
  ArrowLeft,
  Cpu,
  Brain,
  Shield,
  Zap,
  Globe,
  Database,
  Activity,
  Lock,
  Rocket,
  Target
} from "lucide-react";

export default function Features() {
  const features = [
    {
      category: "AI & Machine Learning",
      icon: Brain,
      items: [
        {
          name: "Advanced AI Processing",
          description: "State-of-the-art machine learning algorithms that adapt and learn from your data patterns.",
          highlights: ["Neural Networks", "Deep Learning", "Pattern Recognition"]
        },
        {
          name: "Predictive Analytics",
          description: "Forecast trends and outcomes with our advanced predictive modeling capabilities.",
          highlights: ["Time Series Analysis", "Risk Assessment", "Trend Prediction"]
        }
      ]
    },
    {
      category: "Security & Compliance",
      icon: Shield,
      items: [
        {
          name: "Enterprise-Grade Security",
          description: "Military-level encryption and security protocols to protect your sensitive data.",
          highlights: ["AES-256 Encryption", "Zero-Trust Architecture", "SOC 2 Compliance"]
        },
        {
          name: "Advanced Authentication",
          description: "Multi-factor authentication with biometric and behavioral analysis.",
          highlights: ["MFA", "Biometric Auth", "Risk-Based Auth"]
        }
      ]
    },
    {
      category: "Performance & Scale",
      icon: Rocket,
      items: [
        {
          name: "Global Infrastructure",
          description: "Worldwide network of servers ensuring lightning-fast performance anywhere.",
          highlights: ["CDN Network", "Edge Computing", "Auto-Scaling"]
        },
        {
          name: "Real-Time Processing",
          description: "Process millions of transactions per second with sub-millisecond latency.",
          highlights: ["Stream Processing", "Event Sourcing", "Real-Time Analytics"]
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-between p-6 lg:px-8">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold">Advance</span>
          </Link>
          
          <div className="flex items-center space-x-4">
            <Link to="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-6 text-center bg-gradient-to-br from-background to-primary/5">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
              Advanced Features
            </span>
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto mb-8">
            Discover the cutting-edge capabilities that power the next generation of digital transformation
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              { icon: Cpu, label: "AI-Powered", desc: "Machine Learning at Scale" },
              { icon: Shield, label: "Enterprise Secure", desc: "Military-Grade Protection" },
              { icon: Zap, label: "Lightning Fast", desc: "Sub-millisecond Response" }
            ].map((item, index) => (
              <div key={index} className="p-6 rounded-xl bg-card/50 border border-border/50">
                <item.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-2">{item.label}</h3>
                <p className="text-sm text-foreground/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Features */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          {features.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-20">
              <div className="flex items-center mb-12">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-purple-600/20 flex items-center justify-center mr-4">
                  <category.icon className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold">{category.category}</h2>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                {category.items.map((feature, featureIndex) => (
                  <div 
                    key={featureIndex}
                    className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
                  >
                    <h3 className="text-xl font-semibold mb-4 group-hover:text-primary transition-colors">
                      {feature.name}
                    </h3>
                    <p className="text-foreground/70 mb-6 leading-relaxed">
                      {feature.description}
                    </p>
                    
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium text-foreground/80">Key Highlights:</h4>
                      <div className="flex flex-wrap gap-2">
                        {feature.highlights.map((highlight, highlightIndex) => (
                          <span 
                            key={highlightIndex}
                            className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-primary/10 to-purple-600/10 border-t border-border/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Experience <span className="text-primary">Advanced Features?</span>
          </h2>
          <p className="text-xl text-foreground/70 mb-8 max-w-2xl mx-auto">
            Join thousands of organizations already using our advanced platform to transform their operations.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/login">
              <Button size="lg" className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90">
                Start Free Trial
              </Button>
            </Link>
            <Link to="/">
              <Button variant="outline" size="lg">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
