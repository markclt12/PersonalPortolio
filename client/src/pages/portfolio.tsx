import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ExternalLink,
  Code2,
  Database,
  Server,
  GitBranch,
  Briefcase,
  GraduationCap,
  Award,
  Users,
  Target,
  Zap,
  MessageSquare,
  ChevronDown,
  Menu,
  X,
  ArrowUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useTypingEffect } from "@/hooks/use-typing-effect";

const AnimatedSection = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const projects = [
  {
    id: 1,
    title: "Best Outfits Today (Contributor)",
    url: "https://app.bestoutfitstoday.com/",
    description:
      "A modern web application for fashion and outfit recommendations with an intuitive user interface.",
    tech: ["React", "Node.js", "NEONDB", "POSTCSS", "Tailwind CSS"],
  },
  {
    id: 2,
    title: "TNUCHAMU Organization Platform (Contributor)",
    url: "https://tnuchamu.org/",
    description:
      "Global minyan coordination made simple — real-time updates, easy registration, and seamless shiva listing for every community.",
    tech: ["React", "Express.js", "NEONDB", "POSTCSS", "Tailwind CSS"],
  },
  {
    id: 3,
    title: "SIDC: Car Tracking Management System",
    url: "#",
    description:
      "Developed during internship - A comprehensive car tracking system with real-time monitoring and management capabilities.",
    tech: ["Angular", "Typescript", "JavaScript"],
  },
  {
    id: 3,
    title: "Nihao Dashboard (Contributor)",
    url: "https://nhexpress.info",
    description:
      "A comprehensive dashboard for tracking and managing the business operations of Nihao Express.",
    tech: ["React", "Typescript", "JavaScript", "Node.js", "Express.js", "POSTCSS", "Tailwind CSS"],
  },
];

const technicalSkills = [
  { name: "React.js (v18)", icon: Code2, level: 90 },
  { name: "Angular", icon: Code2, level: 85 },
  { name: "JavaScript/HTML/CSS", icon: Code2, level: 95 },
  { name: "Node.js", icon: Server, level: 80 },
  { name: "Python", icon: Server, level: 75 },
  { name: "MySQL", icon: Database, level: 85 },
  { name: "PostgreSQL", icon: Database, level: 80 },
  { name: "GitHub", icon: GitBranch, level: 85 },
];

const softSkills = [
  {
    name: "Collaboration & Teamwork",
    icon: Users,
    description: "Experienced in Agile environments",
  },
  {
    name: "Attention to Detail",
    icon: Target,
    description: "Precise and thorough in execution",
  },
  {
    name: "Adaptability",
    icon: Zap,
    description: "Quick learner with new technologies",
  },
  {
    name: "Communication",
    icon: MessageSquare,
    description: "Clear and effective communicator",
  },
];

const certifications = [
  "CpE-gnite 2023: The Sky's the Limit - Cloud Computing Basics",
  "CpE-gnite 2023: Introduction to Web Scraping",
  "The Next-Gen Challenge - Engineering and Technology",
  "CCNAv7: Switching, Routing, and Wireless Essentials",
];

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });
  const aboutInView = useInView(aboutRef, { once: true, margin: "-100px" });

  const summaryText =
    "Junior Frontend Web Developer with proven experience contributing to live production websites, including tnuchamu.org, app.bestoutfitstoday.com, and nhexpress.info. Skilled in building responsive, user-centered interfaces with a strong focus on performance, usability, and clean code.";
  const { displayedText: typedSummary, isComplete } = useTypingEffect(
    summaryText,
    30,
    aboutInView,
    500,
  );

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
      setMobileMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "home",
        "about",
        "experience",
        "projects",
        "skills",
        "education",
        "contact",
      ];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);

      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.3], [0, 150]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-xl border-b border-border/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="flex items-center justify-between h-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70"
            >
              MC
            </motion.div>
            <div className="hidden md:flex items-center gap-1">
              {[
                "home",
                "about",
                "experience",
                "projects",
                "skills",
                "education",
                "contact",
              ].map((section, i) => (
                <motion.button
                  key={section}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => scrollToSection(section)}
                  className={`px-4 py-2 rounded-md text-sm font-medium capitalize transition-all duration-300 ${
                    activeSection === section
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "text-foreground hover-elevate"
                  }`}
                  data-testid={`nav-${section}`}
                >
                  {section}
                </motion.button>
              ))}
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={
                mobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl"
          >
            <div className="px-6 py-4 space-y-2">
              {[
                "home",
                "about",
                "experience",
                "projects",
                "skills",
                "education",
                "contact",
              ].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`w-full text-left px-4 py-3 rounded-md text-sm font-medium capitalize transition-all duration-300 ${
                    activeSection === section
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover-elevate"
                  }`}
                  data-testid={`mobile-nav-${section}`}
                >
                  {section}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </nav>

      <motion.div style={{ opacity, scale }}>
        <section
          id="home"
          ref={heroRef}
          className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16"
        >
          <motion.div
            style={{ y }}
            className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5"
          />
          <motion.div
            style={{ y: useTransform(scrollYProgress, [0, 0.3], [0, 100]) }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(76,29,149,0.1),transparent_50%)]"
          />

          <div className="max-w-4xl mx-auto px-6 lg:px-16 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={
                heroInView
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.5 }
              }
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1
                className="text-6xl md:text-8xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-foreground to-primary"
                style={{ overflow: "visible" }} // ← prevent clipping
              >
                {heroInView &&
                  "Mark Culiat".split("").map((char, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 + i * 0.05 }}
                      style={{ display: "inline-block" }} // ← required for y transform on inline elements
                    >
                      {char === " " ? "\u00A0" : char}
                    </motion.span>
                  ))}
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={
                heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
              }
              transition={{ duration: 0.8, delay: 1.5 }}
              className="text-2xl md:text-4xl font-semibold mb-8 text-muted-foreground"
            >
              Frontend Web Developer
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={
                heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
              }
              transition={{ duration: 0.8, delay: 1.8 }}
              className="flex flex-wrap justify-center gap-4 mb-12"
            >
              <Button
                variant="outline"
                size="lg"
                className="gap-2 hover-elevate active-elevate-2"
                asChild
                data-testid="button-email"
              >
                <a href="mailto:markangeloculiat@gmail.com">
                  <Mail className="w-4 h-4" />
                  markangeloculiat@gmail.com
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="gap-2 hover-elevate active-elevate-2"
                asChild
                data-testid="button-phone"
              >
                <a href="tel:09935613776">
                  <Phone className="w-4 h-4" />
                  09935613776
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="gap-2 hover-elevate active-elevate-2"
                data-testid="button-location"
              >
                <MapPin className="w-4 h-4" />
                Batangas City
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={heroInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 1, delay: 2.2 }}
              className="flex justify-center gap-4"
            >
              <Button
                variant="default"
                size="lg"
                className="gap-2"
                asChild
                data-testid="button-github"
              >
                <a
                  href="https://github.com/markclt12"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="w-5 h-5" />
                  GitHub
                </a>
              </Button>
              <Button
                variant="default"
                size="lg"
                className="gap-2"
                asChild
                data-testid="button-linkedin"
              >
                <a
                  href="https://www.linkedin.com/in/mark-angelo-culiat-273213363?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="w-5 h-5" />
                  LinkedIn
                </a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 1,
                delay: 2.5,
                repeat: Infinity,
                repeatType: "reverse",
              }}
              className="absolute bottom-12 left-1/2 -translate-x-1/2"
            >
              <ChevronDown className="w-8 h-8 text-muted-foreground" />
            </motion.div>
          </div>
        </section>
      </motion.div>

      <section id="about" ref={aboutRef} className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <AnimatedSection>
            <h2
              className="text-4xl md:text-5xl font-bold mb-12 text-center"
              data-testid="heading-about"
            >
              About Me
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-5 gap-12">
            <AnimatedSection className="md:col-span-2">
              <h3 className="text-2xl font-semibold mb-6">Summary</h3>
            </AnimatedSection>

            <AnimatedSection className="md:col-span-3">
              <div className="max-w-prose space-y-4 text-lg text-muted-foreground">
                <p className="min-h-[7rem]">
                  {typedSummary}
                  {!isComplete && (
                    <span className="inline-block w-0.5 h-6 bg-primary ml-1 animate-pulse" />
                  )}
                </p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={
                    isComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{ duration: 0.6 }}
                >
                  Developed a car tracking management system during a professional internship, applying real-world problem-solving and modern development practices.

Actively advancing in Full-Stack Development, with a passion for continuous learning and delivering high-quality web solutions that create real impact.
                </motion.p>
              </div>

              <div className="grid grid-cols-3 gap-6 mt-12">
                {[
                  { number: "1+", label: "Years Experience" },
                  { number: "3+", label: "Projects Completed" },
                  
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="text-center"
                  >
                    <div
                      className="text-4xl font-bold text-primary mb-2"
                      data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {stat.number}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section id="experience" className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <AnimatedSection>
            <h2
              className="text-4xl md:text-5xl font-bold mb-16 text-center"
              data-testid="heading-experience"
            >
              Experience
            </h2>
          </AnimatedSection>

          <div className="relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-border" />

            <div className="space-y-12">
              <AnimatedSection>
                <Card className="relative ml-16 md:ml-0 md:w-[calc(50%-2rem)] p-8 hover-elevate transition-all duration-300 bg-card/50 backdrop-blur-sm border-card-border">
                  <div className="absolute -left-12 md:-left-16 top-8 w-8 h-8 rounded-full bg-primary border-4 border-background shadow-lg" />

                  <div className="flex items-start gap-4 mb-4">
                    <Briefcase className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3
                        className="text-xl font-semibold mb-1"
                        data-testid="text-internship-title"
                      >
                        Frontend Web Developer Intern
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Professional Internship
                      </p>
                    </div>
                  </div>

                  <h4 className="font-semibold mb-3 text-lg">
                    SIDC: Car Tracking Management System
                  </h4>
                  <p className="text-muted-foreground mb-4">
                    Developed a comprehensive car tracking management system
                    with real-time monitoring capabilities, user management, and
                    data visualization features.
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {["Angular", "Typescript", "HTML", "SCSS"].map(
                      (tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          data-testid={`badge-tech-${tech.toLowerCase().replace(/\s+/g, "-")}`}
                        >
                          {tech}
                        </Badge>
                      ),
                    )}
                  </div>
                </Card>
              </AnimatedSection>

              <AnimatedSection>
                <Card className="relative ml-16 md:ml-auto md:w-[calc(50%-2rem)] p-8 hover-elevate transition-all duration-300 bg-card/50 backdrop-blur-sm border-card-border">
                  <div className="absolute -left-12 md:left-auto md:-right-16 top-8 w-8 h-8 rounded-full bg-primary border-4 border-background shadow-lg" />

                  <div className="flex items-start gap-4 mb-4">
                    <Database className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3
                        className="text-xl font-semibold mb-1"
                        data-testid="text-mysql-training"
                      >
                        MySQL Database Training
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Technical Certification/Professional Internship
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2 text-muted-foreground mb-4">
                    <li className="flex gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>
                        Relational Database fundamentals and MySQL Architecture
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>
                        Data Types, Database Structure, SQL Constraints
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>
                        MySQL Scripting, Aggregate Functions, and Case
                        Statements
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>
                        Developed and managed sample databases using SQL
                        commands (SELECT, JOIN, GROUP BY)
                      </span>
                    </li>
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {["MySQL", "SQL", "Database Design"].map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        data-testid={`badge-training-${tech.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <AnimatedSection>
            <h2
              className="text-4xl md:text-5xl font-bold mb-16 text-center"
              data-testid="heading-projects"
            >
              Projects
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
              >
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card
                    className="group h-full p-6 hover-elevate transition-all duration-300 cursor-pointer bg-card/50 backdrop-blur-sm border-card-border"
                    data-testid={`card-project-${project.id}`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <Code2 className="w-8 h-8 text-primary" />
                      {project.url !== "#" && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                          asChild
                          data-testid={`button-project-link-${project.id}`}
                        >
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </Button>
                      )}
                    </div>

                    <h3
                      className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors"
                      data-testid={`text-project-title-${project.id}`}
                    >
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tech.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="text-xs"
                          data-testid={`badge-project-tech-${tech.toLowerCase().replace(/\s+/g, "-")}`}
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <AnimatedSection>
            <h2
              className="text-4xl md:text-5xl font-bold mb-16 text-center"
              data-testid="heading-skills"
            >
              Skills
            </h2>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <AnimatedSection>
              <h3 className="text-2xl font-semibold mb-8">Technical Skills</h3>
              <div className="space-y-6">
                {technicalSkills.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <skill.icon className="w-5 h-5 text-primary" />
                        <span
                          className="font-medium"
                          data-testid={`text-skill-${skill.name.toLowerCase().replace(/\s+/g, "-")}`}
                        >
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.1 + 0.3 }}
                        className="h-full bg-primary rounded-full"
                        data-testid={`progress-skill-${skill.name.toLowerCase().replace(/\s+/g, "-")}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection>
              <h3 className="text-2xl font-semibold mb-8">Soft Skills</h3>
              <div className="grid gap-6">
                {softSkills.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.03, rotateY: 2, rotateX: 2 }}
                      transition={{ duration: 0.3 }}
                      style={{ perspective: 1000 }}
                    >
                      <Card
                        className="p-6 hover-elevate transition-all duration-300 bg-card/50 backdrop-blur-sm"
                        data-testid={`card-soft-skill-${skill.name.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-lg bg-primary/10">
                            <skill.icon className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">{skill.name}</h4>
                            <p className="text-sm text-muted-foreground">
                              {skill.description}
                            </p>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>
          </div>

          <AnimatedSection>
            <Card className="p-8 bg-card/50 backdrop-blur-sm">
              <h3 className="text-xl font-semibold mb-6">
                Additional Tools, Technologies, and Methods
              </h3>
              <div className="flex flex-wrap gap-3">
                {[
                  "Bootstrap",
                  "Tailwind CSS",
                  "Postman",
                  "Odoo 18",
                  "REST API",
                  "Agile/Scrum",
                  "Drizzle ORM",
                  "Docker",                  
                  "GitHub",
                  "Twilio",
                  "WhatsApp Business Management",
                  
                ].map((tool, i) => (
                  <motion.div
                    key={tool}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    <Badge
                      variant="outline"
                      className="text-sm px-4 py-2 hover-elevate cursor-default"
                      data-testid={`badge-tool-${tool.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {tool}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </Card>
          </AnimatedSection>
        </div>
      </section>

      <section id="education" className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <AnimatedSection>
            <h2
              className="text-4xl md:text-5xl font-bold mb-16 text-center"
              data-testid="heading-education"
            >
              Education & Achievements
            </h2>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-12">
            <AnimatedSection>
              <Card className="p-8 h-full bg-card/50 backdrop-blur-sm hover-elevate transition-all duration-300">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <GraduationCap className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3
                      className="text-2xl font-semibold mb-2"
                      data-testid="text-degree"
                    >
                      BS Computer Engineering
                    </h3>
                    <p className="text-muted-foreground">
                      Batangas State University
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Alangilan Campus
                    </p>
                  </div>
                </div>
                <p className="text-muted-foreground">
                  Comprehensive education in computer engineering fundamentals,
                  software development, hardware architecture, and modern
                  computing technologies.
                </p>
              </Card>
            </AnimatedSection>

            <AnimatedSection>
              <Card className="p-8 h-full bg-card/50 backdrop-blur-sm hover-elevate transition-all duration-300">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Award className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-semibold">Certifications</h3>
                </div>
                <ul className="space-y-3">
                  {certifications.map((cert, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      className="flex gap-3 text-muted-foreground"
                      data-testid={`text-certification-${i}`}
                    >
                      <span className="text-primary mt-1 flex-shrink-0">•</span>
                      <span>{cert}</span>
                    </motion.li>
                  ))}
                </ul>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="py-24 bg-gradient-to-br from-primary/10 via-background to-accent/10 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(76,29,149,0.15),transparent_50%)]" />

        <div className="max-w-4xl mx-auto px-6 lg:px-16 text-center relative z-10">
          <AnimatedSection>
            <h2
              className="text-4xl md:text-5xl font-bold mb-6"
              data-testid="heading-contact"
            >
              Let's Work Together
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              I'm always open to discussing new projects, creative ideas, or
              opportunities to be part of your vision.
            </p>
          </AnimatedSection>

          <AnimatedSection>
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <motion.div
                whileHover={{ scale: 1.05, y: -4 }}
                transition={{ duration: 0.3 }}
              >
                <Card
                  className="p-6 hover-elevate transition-all duration-300 group cursor-pointer bg-card/50 backdrop-blur-sm"
                  data-testid="card-contact-email"
                >
                  <a
                    href="mailto:markangeloculiat@gmail.com"
                    className="flex items-center gap-4"
                  >
                    <div className="p-4 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold mb-1">Email</div>
                      <div className="text-sm text-muted-foreground">
                        markangeloculiat@gmail.com
                      </div>
                    </div>
                  </a>
                </Card>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, y: -4 }}
                transition={{ duration: 0.3 }}
              >
                <Card
                  className="p-6 hover-elevate transition-all duration-300 group cursor-pointer bg-card/50 backdrop-blur-sm"
                  data-testid="card-contact-phone"
                >
                  <a href="tel:09935613776" className="flex items-center gap-4">
                    <div className="p-4 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold mb-1">Phone</div>
                      <div className="text-sm text-muted-foreground">
                        09935613776
                      </div>
                    </div>
                  </a>
                </Card>
              </motion.div>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <div className="flex justify-center gap-4">
              <Button
                variant="default"
                size="lg"
                className="gap-2"
                asChild
                data-testid="button-contact-github"
              >
                <a
                  href="https://github.com/markclt12"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="w-5 h-5" />
                  GitHub
                </a>
              </Button>
              <Button
                variant="default"
                size="lg"
                className="gap-2"
                asChild
                data-testid="button-contact-linkedin"
              >
                <a
                  href="https://www.linkedin.com/in/mark-angelo-culiat-273213363?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="w-5 h-5" />
                  LinkedIn
                </a>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <footer className="py-8 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 text-center text-sm text-muted-foreground">
          <p>© 2025 Mark Angelo D. Culiat. All rights reserved.</p>
        </div>
      </footer>

      {showScrollTop && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="fixed bottom-8 right-8 z-40"
        >
          <Button
            variant="default"
            size="icon"
            onClick={scrollToTop}
            className="rounded-full shadow-lg hover:shadow-xl transition-shadow"
            aria-label="Scroll to top"
            data-testid="button-scroll-to-top"
          >
            <ArrowUp className="w-5 h-5" />
          </Button>
        </motion.div>
      )}
    </div>
  );
}
