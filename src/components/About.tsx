import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  Target,
  Users,
  Award,
  Globe,
  ArrowRight,
  Quote,
  Star,
  TrendingUp,
  Lightbulb,
} from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Precision Insights",
      description:
        "Our advanced AI models extract the most relevant insights from your documents with unparalleled accuracy.",
    },
    {
      icon: Lightbulb,
      title: "Innovative Technology",
      description:
        "We're constantly pushing the boundaries of what's possible in document analysis, bringing cutting-edge solutions to your fingertips.",
    },
    {
      icon: Users,
      title: "Tailored for Enterprises",
      description:
        "Designed to meet the needs of large organizations, DocuAI seamlessly integrates with your existing workflows and systems.",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description:
        "From law firms to Fortune 500 companies, we're helping businesses worldwide transform their document-driven processes.",
    },
  ];

  const stats = [
    { value: "2019", label: "Founded", icon: Award },
    { value: "500+", label: "Enterprise Clients", icon: Users },
    { value: "99.9%", label: "Uptime", icon: TrendingUp },
    { value: "20+", label: "Countries", icon: Globe },
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "CEO & Co-Founder",
      image: "SJ",
      bio: "Former VP of Product at TechCorp. 15+ years building scalable AI solutions.",
    },
    {
      name: "Michael Chen",
      role: "CTO & Co-Founder",
      image: "MC",
      bio: "Ex-Google engineer. Expert in natural language processing and machine learning.",
    },
    {
      name: "Emily Rodriguez",
      role: "Head of Design",
      image: "ER",
      bio: "Award-winning designer with experience at top design agencies and enterprise software companies.",
    },
    {
      name: "David Kim",
      role: "VP of Engineering",
      image: "DK",
      bio: "Former Meta engineer. Passionate about building scalable, secure, and user-friendly platforms.",
    },
  ];

  return (
    <section className="py-24 bg-background text-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            About DocuAI
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Unlocking the Power of
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Document Intelligence
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            DocuAI is a cutting-edge SaaS platform that empowers enterprises to
            extract actionable insights from their documents using advanced AI
            technology.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Our Story</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded in 2019, DocuAI was born out of a frustration with the
                inefficient and error-prone document analysis processes used by
                large enterprises and law firms.
              </p>
              <p>
                After years of working with clients to extract insights from
                complex contracts, reports, and PDFs, we knew there had to be a
                better way. So we built it.
              </p>
              <p>
                Today, we're proud to serve over 500 enterprise clients
                worldwide, helping them transform their document-driven
                workflows and unlock new business opportunities.
              </p>
            </div>
            <Button className="group">
              Read Our Full Story
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <div className="relative">
            <Card className="border-border/50 overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-primary/20 via-background to-accent/20 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="size-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                      <Quote className="size-8 text-primary" />
                    </div>
                    <blockquote className="text-lg font-medium max-w-sm">
                      "DocuAI has been a game-changer for our business. The
                      insights we're able to extract from our documents have
                      transformed how we make strategic decisions."
                    </blockquote>
                    <cite className="text-sm text-muted-foreground">
                      - Jessica Davis, CTO, TechStartup Inc.
                    </cite>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card
                key={index}
                className="text-center border-border/50 hover:border-primary/20 transition-colors"
              >
                <CardContent className="p-6">
                  <div className="size-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="size-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Values</h3>
            <p className="text-muted-foreground">
              The principles that guide everything we do and every decision we
              make.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card
                  key={index}
                  className="border-border/50 hover:border-primary/20 transition-all duration-300 group"
                >
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="size-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold mb-3">
                          {value.title}
                        </h4>
                        <p className="text-muted-foreground leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Team */}
        <div className="text-center">
          <div className="max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Meet Our Team</h3>
            <p className="text-muted-foreground">
              The talented individuals behind our success, working together to
              build something amazing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {team.map((member, index) => (
              <Card
                key={index}
                className="border-border/50 hover:border-primary/20 transition-all duration-300 group"
              >
                <CardContent className="p-6 text-center">
                  <div className="size-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold text-xl">
                    {member.image}
                  </div>
                  <h4 className="font-semibold mb-1">{member.name}</h4>
                  <p className="text-sm text-primary mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center">
            <Button variant="outline" className="group">
              View All Team Members
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-20">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-5 text-primary fill-current" />
                ))}
              </div>
              <blockquote className="text-xl lg:text-2xl font-medium mb-6 max-w-3xl mx-auto">
                "DocuAI has completely transformed how we approach document
                analysis. What used to take weeks now takes days, and the results
                are consistently accurate and insightful."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="size-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-secondary-foreground font-bold">
                  JD
                </div>
                <div className="text-left">
                  <div className="font-semibold">Jessica Davis</div>
                  <div className="text-sm text-muted-foreground">
                    CTO, TechStartup Inc.
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}