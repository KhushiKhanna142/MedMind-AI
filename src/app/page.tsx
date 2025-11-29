"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Brain, Bot, TestTube, Check, Zap, Shield, Users, ChevronRight, Star } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-background via-background to-secondary/10">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
      >
        <div className="container flex h-16 items-center px-4 lg:px-8">
          <Link className="flex items-center justify-center gap-2 font-bold text-lg" href="#">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Brain className="h-5 w-5" />
            </div>
            Medimind
          </Link>
          <nav className="ml-auto hidden md:flex gap-6">
            <Link className="text-sm font-medium hover:text-primary transition-colors" href="#features">
              Features
            </Link>
            <Link className="text-sm font-medium hover:text-primary transition-colors" href="#pricing">
              Pricing
            </Link>
            <Link className="text-sm font-medium hover:text-primary transition-colors" href="#testimonials">
              Testimonials
            </Link>
          </nav>
          <div className="ml-4 flex gap-2">
            <Link href="/sign-in">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link href="/dashboard">
              <Button size="sm">
                Get Started <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </motion.header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full py-20 md:py-32 lg:py-40 overflow-hidden">
          <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

          <div className="container relative px-4 md:px-6">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="flex flex-col items-center space-y-8 text-center"
            >
              <motion.div variants={fadeInUp}>
                <Badge variant="secondary" className="px-4 py-1.5 text-sm font-medium">
                  <Zap className="mr-2 h-3 w-3" />
                  AI-Powered Medical Intelligence
                </Badge>
              </motion.div>

              <motion.div variants={fadeInUp} className="space-y-4 max-w-4xl">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/60">
                  Build Medical AI Agents
                  <br />
                  <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text">
                    That Actually Work
                  </span>
                </h1>
                <p className="mx-auto max-w-[700px] text-lg text-muted-foreground md:text-xl">
                  Train, deploy, and certify medical AI agents with our end-to-end platform. From data to deployment in minutes.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
                <Link href="/dashboard">
                  <Button size="lg" className="group">
                    Start Building Free
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="#demo">
                  <Button variant="outline" size="lg">
                    Watch Demo
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                variants={fadeInUp}
                className="flex flex-wrap items-center justify-center gap-8 pt-8 text-sm text-muted-foreground"
              >
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  No credit card required
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  HIPAA compliant
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  SOC 2 certified
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="w-full py-12 bg-secondary/20 border-y">
          <div className="container px-4 md:px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-2 md:grid-cols-4 gap-8"
            >
              {[
                { value: "10K+", label: "AI Agents Deployed" },
                { value: "99.9%", label: "Uptime SLA" },
                { value: "50+", label: "Supported Models" },
                { value: "24/7", label: "Expert Support" }
              ].map((stat, i) => (
                <motion.div key={i} variants={fadeInUp} className="text-center">
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-20 md:py-32">
          <div className="container px-4 md:px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="space-y-12"
            >
              <motion.div variants={fadeInUp} className="text-center space-y-4">
                <Badge variant="outline">Features</Badge>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  Everything you need to build medical AI
                </h2>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-lg">
                  From training to deployment, our platform handles the complexity so you can focus on building great agents.
                </p>
              </motion.div>

              <motion.div variants={staggerContainer} className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    icon: Brain,
                    title: "Train Custom Models",
                    description: "Fine-tune 7-8B parameter models on your medical datasets with automatic hyperparameter optimization.",
                    features: ["MIMIC-IV & PubMed datasets", "AutoML pipeline", "Cost optimization"]
                  },
                  {
                    icon: Bot,
                    title: "Build AI Agents",
                    description: "Create specialized medical agents with RAG, tool calling, and safety guardrails built-in.",
                    features: ["Multi-modal support", "Tool integration", "Safety first design"]
                  },
                  {
                    icon: TestTube,
                    title: "Test & Certify",
                    description: "Validate your agents with rigorous testing frameworks and get compliance certification.",
                    features: ["AgentClinic simulations", "Performance analytics", "Compliance reports"]
                  }
                ].map((feature, i) => (
                  <motion.div key={i} variants={fadeInUp}>
                    <Card className="h-full border-muted hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5">
                      <CardHeader>
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                          <feature.icon className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle className="mt-4">{feature.title}</CardTitle>
                        <CardDescription>{feature.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {feature.features.map((f, j) => (
                            <li key={j} className="flex items-center gap-2 text-sm">
                              <Check className="h-4 w-4 text-primary" />
                              {f}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="w-full py-20 md:py-32 bg-secondary/5">
          <div className="container px-4 md:px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="space-y-12"
            >
              <motion.div variants={fadeInUp} className="text-center space-y-4">
                <Badge variant="outline">Pricing</Badge>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  Simple, transparent pricing
                </h2>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-lg">
                  Start free, scale as you grow. No hidden fees.
                </p>
              </motion.div>

              <motion.div variants={staggerContainer} className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {[
                  {
                    name: "Starter",
                    price: "$0",
                    description: "Perfect for trying out Medimind",
                    features: [
                      "1 AI agent",
                      "100 API calls/month",
                      "Community support",
                      "Basic analytics"
                    ],
                    cta: "Start Free"
                  },
                  {
                    name: "Professional",
                    price: "$99",
                    description: "For healthcare teams",
                    features: [
                      "Unlimited agents",
                      "10K API calls/month",
                      "Priority support",
                      "Advanced analytics",
                      "Custom models",
                      "SSO & RBAC"
                    ],
                    cta: "Start Trial",
                    popular: true
                  },
                  {
                    name: "Enterprise",
                    price: "Custom",
                    description: "For large organizations",
                    features: [
                      "Everything in Pro",
                      "Unlimited API calls",
                      "Dedicated support",
                      "Custom deployment",
                      "SLA guarantee",
                      "Compliance audit"
                    ],
                    cta: "Contact Sales"
                  }
                ].map((plan, i) => (
                  <motion.div key={i} variants={fadeInUp}>
                    <Card className={`h-full relative ${plan.popular ? 'border-primary shadow-lg shadow-primary/10' : ''}`}>
                      {plan.popular && (
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                          <Badge>Most Popular</Badge>
                        </div>
                      )}
                      <CardHeader>
                        <CardTitle>{plan.name}</CardTitle>
                        <div className="flex items-baseline gap-1 mt-4">
                          <span className="text-3xl font-bold">{plan.price}</span>
                          {plan.price !== "Custom" && <span className="text-muted-foreground">/month</span>}
                        </div>
                        <CardDescription className="pt-2">{plan.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3">
                          {plan.features.map((feature, j) => (
                            <li key={j} className="flex items-center gap-2 text-sm">
                              <Check className="h-4 w-4 text-primary shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                      <CardFooter>
                        <Button className="w-full" variant={plan.popular ? "default" : "outline"}>
                          {plan.cta}
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="w-full py-20 md:py-32">
          <div className="container px-4 md:px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="space-y-12"
            >
              <motion.div variants={fadeInUp} className="text-center space-y-4">
                <Badge variant="outline">Testimonials</Badge>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  Trusted by healthcare teams
                </h2>
              </motion.div>

              <motion.div variants={staggerContainer} className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    quote: "Medimind cut our AI development time from months to weeks. The platform is incredibly intuitive.",
                    author: "Dr. Sarah Chen",
                    role: "Chief Medical Officer",
                    company: "HealthTech Innovations"
                  },
                  {
                    quote: "Finally, a platform that understands both healthcare compliance and modern AI. Game changer.",
                    author: "Michael Rodriguez",
                    role: "VP of Engineering",
                    company: "MedAI Solutions"
                  },
                  {
                    quote: "The testing framework gives us confidence that our agents are safe and reliable for patient care.",
                    author: "Dr. Emily Watson",
                    role: "Research Director",
                    company: "Clinical AI Lab"
                  }
                ].map((testimonial, i) => (
                  <motion.div key={i} variants={fadeInUp}>
                    <Card className="h-full">
                      <CardHeader>
                        <div className="flex gap-1 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                          ))}
                        </div>
                        <CardDescription className="text-foreground">
                          &quot;{testimonial.quote}&quot;
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                            {testimonial.author.charAt(0)}
                          </div>
                          <div>
                            <div className="font-semibold text-sm">{testimonial.author}</div>
                            <div className="text-xs text-muted-foreground">
                              {testimonial.role} at {testimonial.company}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-20 md:py-32 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent">
          <div className="container px-4 md:px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="flex flex-col items-center space-y-8 text-center"
            >
              <div className="space-y-4 max-w-2xl">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  Ready to build the future of healthcare?
                </h2>
                <p className="text-muted-foreground md:text-lg">
                  Join thousands of healthcare innovators building with Medimind.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/dashboard">
                  <Button size="lg" className="group">
                    Start Building Now
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/sign-in">
                  <Button variant="outline" size="lg">
                    Talk to Sales
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 border-t bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="col-span-2 md:col-span-1">
              <Link className="flex items-center gap-2 font-bold text-lg mb-4" href="#">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Brain className="h-4 w-4" />
                </div>
                Medimind
              </Link>
              <p className="text-sm text-muted-foreground">
                Building the future of medical AI, one agent at a time.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#features" className="hover:text-foreground transition-colors">Features</Link></li>
                <li><Link href="#pricing" className="hover:text-foreground transition-colors">Pricing</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">Documentation</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">API Reference</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground transition-colors">About</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">Blog</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">Careers</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground transition-colors">Privacy</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">Terms</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">Security</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">Compliance</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
            <p>© 2024 Medimind. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
