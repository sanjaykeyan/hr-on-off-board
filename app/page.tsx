export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3), 0 0 40px rgba(99, 102, 241, 0.2); }
          50% { box-shadow: 0 0 30px rgba(59, 130, 246, 0.5), 0 0 60px rgba(99, 102, 241, 0.3); }
        }
        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-glow { animation: glow 3s ease-in-out infinite; }
        .animate-slide-in-up { animation: slideInUp 0.6s ease-out; }
        .animate-slide-in-down { animation: slideInDown 0.6s ease-out; }
        .animate-pulse-slow { animation: pulse-slow 2s ease-in-out infinite; }
        .bg-shimmer {
          background: linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0) 100%);
          background-size: 1000px 100%;
          animation: shimmer 3s infinite;
        }
        .glass-effect {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .gradient-text {
          background: linear-gradient(135deg, #60A5FA 0%, #A78BFA 50%, #EC4899 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>
      {/* Navigation */}
      <nav className="fixed top-0 w-full glass-effect border-b border-blue-400/10 z-50 animate-slide-in-down">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg hover:shadow-2xl transition">
                <span className="text-white font-bold text-lg">✨</span>
              </div>
              <span className="text-xl font-bold gradient-text">OnboardAI</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-blue-100 hover:text-blue-300 transition font-medium">Features</a>
              <a href="#how-it-works" className="text-blue-100 hover:text-blue-300 transition font-medium">How it Works</a>
              <a href="#benefits" className="text-blue-100 hover:text-blue-300 transition font-medium">Benefits</a>
              <a href="/dashboard" className="px-6 py-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white rounded-full hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition font-semibold">
                Get Started
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float" style={{animationDelay: "1s"}}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-float" style={{animationDelay: "2s"}}></div>
      </div>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-slide-in-up">
              <div className="inline-block px-4 py-2 glass-effect rounded-full hover:scale-105 transition">
                <span className="bg-gradient-to-r from-blue-400 to-pink-400 bg-clip-text text-transparent font-semibold text-sm">🚀 AI-Powered HR Automation</span>
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="text-white">Transform Employee</span>
                <br />
                <span className="gradient-text text-6xl md:text-7xl">Onboarding with AI</span>
              </h1>
              <p className="text-xl text-blue-100/80 leading-relaxed max-w-xl">
                Automate your entire onboarding workflow with intelligent AI agents. 
                Reduce manual tasks by 90%, ensure compliance, and create unforgettable 
                first-day experiences for every new hire.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a href="/dashboard" className="px-8 py-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white rounded-full font-semibold hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition transform text-center">
                  Start Free Trial
                </a>
                <button className="px-8 py-4 glass-effect text-blue-300 rounded-full font-semibold hover:bg-white/10 hover:border-blue-300/50 transition group">
                  Watch Demo <span className="group-hover:translate-x-1 transition inline-block ml-2">→</span>
                </button>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-pink-500 border-2 border-slate-800 hover:scale-110 transition"></div>
                  ))}
                </div>
                <div>
                  <p className="text-sm text-blue-200">
                    <span className="font-bold text-white">2,500+</span> companies trust us
                  </p>
                </div>
              </div>
            </div>
            <div className="relative group animate-float" style={{animationDelay: "0.5s"}}>
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur-2xl opacity-40 group-hover:opacity-70 transition animate-glow"></div>
              <div className="relative glass-effect rounded-3xl p-8 border border-blue-400/20">
                <div className="space-y-4">
                  {[
                    { status: "completed", title: "Equipment Assigned", desc: "Automated provisioning", icon: "✓" },
                    { status: "completed", title: "Documents Signed", desc: "E-signature integration", icon: "✓" },
                    { status: "in-progress", title: "Access Provisioning", desc: "In progress...", icon: "⚙️" },
                    { status: "pending", title: "Training Scheduled", desc: "Pending", icon: "○" },
                  ].map((item, idx) => (
                    <div key={idx} className={`flex items-center gap-3 transition ${item.status === "pending" ? "opacity-50" : ""}`}>
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                        item.status === "completed" ? "bg-gradient-to-br from-green-400/30 to-emerald-500/30 border border-green-400/50 text-green-300" :
                        item.status === "in-progress" ? "bg-gradient-to-br from-blue-400/30 to-purple-500/30 border border-blue-400/50 text-blue-300 animate-pulse-slow" :
                        "bg-slate-700/30 border border-slate-600/50 text-slate-400"
                      }`}>
                        {item.icon}
                      </div>
                      <div>
                        <p className="font-semibold text-white">{item.title}</p>
                        <p className="text-sm text-blue-300/60">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { value: "90%", label: "Time Saved" },
              { value: "10x", label: "Faster Process" },
              { value: "99.9%", label: "Compliance Rate" },
              { value: "24/7", label: "AI Availability" },
            ].map((stat, i) => (
              <div key={i} className="group">
                <div className="glass-effect rounded-2xl p-8 text-center hover:border-blue-400/50 transition transform hover:scale-105 hover:-translate-y-2">
                  <p className="text-5xl font-bold gradient-text mb-3">{stat.value}</p>
                  <p className="text-blue-200 font-medium">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-white">Intelligent</span> <span className="gradient-text">Features</span>
            </h2>
            <p className="text-xl text-blue-100/70 max-w-2xl mx-auto">
              Our AI agents handle everything from documentation to compliance, 
              so you can focus on welcoming your new team members.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🤖",
                title: "AI-Powered Workflows",
                description: "Smart automation that learns and adapts to your company's unique processes and policies.",
                color: "from-blue-500/20 to-blue-600/20"
              },
              {
                icon: "📋",
                title: "Document Management",
                description: "Automated document collection, verification, and e-signature integration with audit trails.",
                color: "from-purple-500/20 to-purple-600/20"
              },
              {
                icon: "🔐",
                title: "Access Provisioning",
                description: "Automatic setup of accounts, permissions, and system access across all platforms.",
                color: "from-pink-500/20 to-pink-600/20"
              },
              {
                icon: "📧",
                title: "Smart Communication",
                description: "Personalized welcome emails, reminders, and updates sent at the perfect time.",
                color: "from-indigo-500/20 to-indigo-600/20"
              },
              {
                icon: "✅",
                title: "Compliance Tracking",
                description: "Ensure 100% regulatory compliance with automated checks and documentation.",
                color: "from-cyan-500/20 to-cyan-600/20"
              },
              {
                icon: "📊",
                title: "Analytics Dashboard",
                description: "Real-time insights into onboarding progress, bottlenecks, and completion rates.",
                color: "from-orange-500/20 to-orange-600/20"
              },
            ].map((feature, i) => (
              <div key={i} className={`group glass-effect rounded-2xl p-8 border border-blue-400/10 hover:border-blue-400/40 transition transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/20 bg-gradient-to-br ${feature.color}`}>
                <div className="text-5xl mb-4 group-hover:scale-125 transition">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                <p className="text-blue-100/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-white">How It</span> <span className="gradient-text">Works</span>
            </h2>
            <p className="text-xl text-blue-100/70 max-w-2xl mx-auto">
              Get started in minutes with our simple three-step process
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Connect Your Systems",
                description: "Integrate with your existing HR tools, email, and IT systems in just a few clicks.",
                icon: "🔗"
              },
              {
                step: "02",
                title: "Customize Workflows",
                description: "Our AI learns your processes and creates personalized onboarding flows automatically.",
                icon: "⚙️"
              },
              {
                step: "03",
                title: "Launch & Automate",
                description: "Sit back and let AI agents handle everything while you track progress in real-time.",
                icon: "🚀"
              },
            ].map((item, i) => (
              <div key={i} className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition"></div>
                <div className="relative glass-effect rounded-2xl p-8 border border-blue-400/10 group-hover:border-blue-400/40 transition group-hover:-translate-y-1">
                  <div className="text-6xl font-bold text-blue-500/20 mb-4 group-hover:text-blue-400/40 transition">{item.step}</div>
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-2xl font-bold mb-3 text-white">{item.title}</h3>
                  <p className="text-blue-100/70">{item.description}</p>
                </div>
                {i < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform translate-x-1/2 -translate-y-1/2 z-20">
                    <div className="text-4xl text-gradient-text animate-pulse">→</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                <span className="text-white">Why Companies</span>
                <br />
                <span className="gradient-text">Choose OnboardAI</span>
              </h2>
              <div className="space-y-6">
                {[
                  {
                    title: "Save Time & Money",
                    description: "Reduce onboarding time from weeks to days, cutting administrative costs by up to 75%."
                  },
                  {
                    title: "Improve Experience",
                    description: "Create consistent, personalized onboarding journeys that new hires love."
                  },
                  {
                    title: "Ensure Compliance",
                    description: "Never miss a document or deadline with automated compliance tracking."
                  },
                  {
                    title: "Scale Effortlessly",
                    description: "Handle 1 or 1,000 new hires with the same level of excellence."
                  },
                ].map((benefit, i) => (
                  <div key={i} className="flex gap-4 group hover:translate-x-2 transition">
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold group-hover:scale-110 transition">
                      ✓
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-white group-hover:text-blue-300 transition">{benefit.title}</h3>
                      <p className="text-blue-100/70">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur-2xl opacity-50 group-hover:opacity-75 transition animate-glow"></div>
              <div className="relative glass-effect rounded-3xl p-12 text-white border border-blue-400/20 group-hover:border-blue-400/40 transition">
                <h3 className="text-3xl font-bold mb-8">Trusted by Industry Leaders</h3>
                <div className="space-y-6">
                  <div className="glass-effect rounded-xl p-6 border border-blue-300/20 hover:border-blue-300/50 transition">
                    <p className="italic mb-4 text-blue-50">
                      "OnboardAI transformed our hiring process. We went from 3 weeks to 3 days for complete onboarding."
                    </p>
                    <p className="font-semibold text-blue-200">— Sarah Chen, VP of HR at TechCorp</p>
                  </div>
                  <div className="glass-effect rounded-xl p-6 border border-blue-300/20 hover:border-blue-300/50 transition">
                    <p className="italic mb-4 text-blue-50">
                      "The AI automation is incredible. It feels like having a dedicated onboarding team working 24/7."
                    </p>
                    <p className="font-semibold text-blue-200">— Michael Rodriguez, People Ops at StartupX</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 blur-3xl"></div>
        <div className="relative max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Ready to Transform Your</span>
            <br />
            <span className="gradient-text">Onboarding?</span>
          </h2>
          <p className="text-xl mb-8 text-blue-100/80 max-w-2xl mx-auto">
            Join thousands of companies using AI to create exceptional employee experiences
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/dashboard" className="px-8 py-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white rounded-full font-semibold hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition transform text-center">
              Start Free Trial
            </a>
            <button className="px-8 py-4 glass-effect text-blue-300 rounded-full font-semibold hover:bg-white/10 hover:border-blue-300/50 transition group">
              Schedule a Demo <span className="group-hover:translate-x-1 transition inline-block ml-2">→</span>
            </button>
          </div>
          <p className="mt-8 text-blue-200/60 text-sm">
            No credit card required • Setup in 5 minutes • Cancel anytime
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-blue-400/10 bg-gradient-to-b from-slate-950 to-blue-950/50 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">✨</span>
                </div>
                <span className="text-xl font-bold gradient-text">OnboardAI</span>
              </div>
              <p className="text-blue-300/60">Automating employee onboarding with intelligent AI agents.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white">Product</h4>
              <ul className="space-y-2 text-blue-300/60">
                <li><a href="#" className="hover:text-blue-300 transition">Features</a></li>
                <li><a href="#" className="hover:text-blue-300 transition">Pricing</a></li>
                <li><a href="#" className="hover:text-blue-300 transition">Integrations</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white">Company</h4>
              <ul className="space-y-2 text-blue-300/60">
                <li><a href="#" className="hover:text-blue-300 transition">About</a></li>
                <li><a href="#" className="hover:text-blue-300 transition">Blog</a></li>
                <li><a href="#" className="hover:text-blue-300 transition">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white">Legal</h4>
              <ul className="space-y-2 text-blue-300/60">
                <li><a href="#" className="hover:text-blue-300 transition">Privacy</a></li>
                <li><a href="#" className="hover:text-blue-300 transition">Terms</a></li>
                <li><a href="#" className="hover:text-blue-300 transition">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-blue-400/10 pt-8 text-center text-blue-300/50">
            <p>© 2025 OnboardAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
