import React, { useState } from 'react';
import { 
  Cloud, 
  Zap, 
  Globe, 
  Shield, 
  Terminal, 
  BarChart, 
  Cpu,
  GitBranch,
  Clock,
  Database,
  Github,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

function FeatureCard({ icon: Icon, title, description }: { 
  icon: React.ElementType, 
  title: string, 
  description: string 
}) {
  return (
    <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 card-hover">
      <Icon className="w-8 h-8 text-neon-cyan mb-4" />
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  );
}

function App() {
  const [isDocsOpen, setIsDocsOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Hero Section */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-neon-cyan/10 to-transparent" />
        <nav className="container mx-auto px-6 py-6 fixed top-0 left-0 right-0 z-50 bg-dark-bg/80 backdrop-blur-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Cloud className="w-8 h-8 text-neon-cyan" />
              <span className="text-2xl font-bold neon-text">NeonCloud</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('features')} className="text-gray-300 hover:text-neon-cyan">Features</button>
              <button onClick={() => scrollToSection('stats')} className="text-gray-300 hover:text-neon-cyan">Stats</button>
              <button onClick={() => scrollToSection('tech-stack')} className="text-gray-300 hover:text-neon-cyan">Technology</button>
              <button onClick={() => scrollToSection('resources')} className="text-gray-300 hover:text-neon-cyan">Resources</button>
            </div>
            <button onClick={() => scrollToSection('cta')} className="bg-gradient-to-r from-cyan-500 to-purple-500 px-6 py-2 rounded-full font-semibold hover:opacity-90">
              Get Started
            </button>
          </div>
        </nav>

        <div className="container mx-auto px-6 pt-32 pb-24 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-8 gradient-text">
            Deploy at the Speed of Light
          </h1>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Experience lightning-fast deployments with automatic scaling and zero configuration. 
            Your projects, powered by the future of cloud hosting.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button onClick={() => scrollToSection('deploy')} className="bg-neon-cyan text-gray-900 px-8 py-3 rounded-full font-bold hover:opacity-90 transition-opacity">
              Start Deploying
            </button>
            <button onClick={() => setIsDocsOpen(!isDocsOpen)} className="border border-neon-cyan text-neon-cyan px-8 py-3 rounded-full font-bold hover:bg-neon-cyan/10 transition-colors">
              View Documentation
            </button>
          </div>
        </div>
      </header>

      {/* Documentation Rollup */}
      <div className={`transition-all duration-300 ease-in-out overflow-hidden ${isDocsOpen ? 'max-h-[500px]' : 'max-h-0'}`}>
        <div className="container mx-auto px-6 py-8 bg-gray-800/50 rounded-xl border border-gray-700 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold gradient-text">Quick Documentation</h3>
            <button 
              onClick={() => setIsDocsOpen(false)}
              className="text-gray-400 hover:text-neon-cyan"
            >
              <ChevronUp className="w-6 h-6" />
            </button>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold mb-4">Getting Started</h4>
              <ul className="space-y-2 text-gray-400">
                <li>• Create a new project</li>
                <li>• Connect your repository</li>
                <li>• Configure build settings</li>
                <li>• Deploy your application</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Key Features</h4>
              <ul className="space-y-2 text-gray-400">
                <li>• Automatic deployments</li>
                <li>• Preview environments</li>
                <li>• Custom domains</li>
                <li>• Environment variables</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <section id="features" className="container mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-center mb-16 gradient-text">
          Everything You Need to Scale
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard 
            icon={Zap}
            title="Instant Deployments"
            description="Push to deploy automatically with continuous integration and zero downtime."
          />
          <FeatureCard 
            icon={Globe}
            title="Global Edge Network"
            description="Deploy to multiple regions worldwide for the fastest possible access."
          />
          <FeatureCard 
            icon={Shield}
            title="Enterprise Security"
            description="Built-in SSL, DDoS protection, and advanced security features."
          />
          <FeatureCard 
            icon={Terminal}
            title="Serverless Functions"
            description="Run code without managing servers, scale automatically."
          />
          <FeatureCard 
            icon={BarChart}
            title="Real-time Analytics"
            description="Monitor performance, usage, and errors in real-time."
          />
          <FeatureCard 
            icon={GitBranch}
            title="Preview Deployments"
            description="Automatically deploy and preview changes for every git branch."
          />
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="bg-gray-800/30 py-24">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">99.99%</div>
              <p className="text-gray-400">Uptime Guarantee</p>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">150+</div>
              <p className="text-gray-400">Edge Locations</p>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">5M+</div>
              <p className="text-gray-400">Deployments Monthly</p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section id="tech-stack" className="container mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-center mb-16 gradient-text">
          Powered by Cutting-Edge Tech
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col items-center p-6 bg-gray-800/30 rounded-xl">
            <Cpu className="w-12 h-12 text-neon-cyan mb-4" />
            <h3 className="text-xl font-bold mb-2">Auto-Scaling</h3>
            <p className="text-gray-400 text-center">Scale resources automatically based on demand</p>
          </div>
          <div className="flex flex-col items-center p-6 bg-gray-800/30 rounded-xl">
            <Clock className="w-12 h-12 text-neon-cyan mb-4" />
            <h3 className="text-xl font-bold mb-2">Zero Downtime</h3>
            <p className="text-gray-400 text-center">Continuous deployment without interruptions</p>
          </div>
          <div className="flex flex-col items-center p-6 bg-gray-800/30 rounded-xl">
            <Database className="w-12 h-12 text-neon-cyan mb-4" />
            <h3 className="text-xl font-bold mb-2">Edge Caching</h3>
            <p className="text-gray-400 text-center">Content delivery at lightning speed</p>
          </div>
          <div className="flex flex-col items-center p-6 bg-gray-800/30 rounded-xl">
            <Shield className="w-12 h-12 text-neon-cyan mb-4" />
            <h3 className="text-xl font-bold mb-2">SSL Security</h3>
            <p className="text-gray-400 text-center">Automatic HTTPS and security features</p>
          </div>
        </div>
      </section>

      {/* Deploy Section */}
      <section id="deploy" className="container mx-auto px-6 py-24">
        <div className="bg-gray-800/50 rounded-xl border border-gray-700 p-12 text-center">
          <Github className="w-16 h-16 text-neon-cyan mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-6 gradient-text">Ready to Deploy?</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Connect your GitHub repository and start deploying your projects in minutes.
            Experience the future of cloud hosting with NeonCloud.
          </p>
          <div className="flex justify-center space-x-4">
            <input
              type="text"
              placeholder="Your GitHub Repository URL"
              className="bg-gray-900/50 text-gray-300 px-6 py-3 rounded-full w-full max-w-md focus:outline-none focus:ring-2 focus:ring-neon-cyan"
            />
            <button className="bg-neon-cyan text-gray-900 px-8 py-3 rounded-full font-bold hover:opacity-90 transition-opacity">
              Deploy
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 py-24">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-8 gradient-text">
            Ready to Deploy Your Future?
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Join thousands of developers and companies who trust NeonCloud for their hosting needs.
          </p>
          <button onClick={() => scrollToSection('deploy')} className="bg-gradient-to-r from-cyan-500 to-purple-500 px-8 py-3 rounded-full font-bold hover:opacity-90 transition-opacity">
            Start Free Trial
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer id="resources" className="bg-gray-900 py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <Cloud className="w-6 h-6 text-neon-cyan" />
                <span className="text-xl font-bold neon-text">NeonCloud</span>
              </div>
              <p className="text-gray-400">
                Next-generation cloud hosting for modern applications.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Product</h3>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => scrollToSection('features')} className="hover:text-neon-cyan">Features</button></li>
                <li><button onClick={() => scrollToSection('stats')} className="hover:text-neon-cyan">Stats</button></li>
                <li><button onClick={() => scrollToSection('tech-stack')} className="hover:text-neon-cyan">Enterprise</button></li>
                <li><button onClick={() => scrollToSection('features')} className="hover:text-neon-cyan">Case Studies</button></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Resources</h3>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => setIsDocsOpen(true)} className="hover:text-neon-cyan">Documentation</button></li>
                <li><button onClick={() => setIsDocsOpen(true)} className="hover:text-neon-cyan">API Reference</button></li>
                <li><button onClick={() => scrollToSection('stats')} className="hover:text-neon-cyan">Status</button></li>
                <li><button onClick={() => scrollToSection('resources')} className="hover:text-neon-cyan">Blog</button></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => scrollToSection('features')} className="hover:text-neon-cyan">About</button></li>
                <li><button onClick={() => scrollToSection('cta')} className="hover:text-neon-cyan">Careers</button></li>
                <li><button onClick={() => scrollToSection('resources')} className="hover:text-neon-cyan">Contact</button></li>
                <li><button onClick={() => scrollToSection('resources')} className="hover:text-neon-cyan">Legal</button></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>© 2025 NeonCloud. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;