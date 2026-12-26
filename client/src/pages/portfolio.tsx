import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  ExternalLink,
  Code2,
  Database,
  Server,
  Cloud,
  Shield,
  KeyRound,
  Activity,
  Boxes,
  Wrench,
  GraduationCap,
  Award,
  Users,
  Target,
  Zap,
  MessageSquare,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowUp,
  Home,
  User,
  Briefcase,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { useTypingEffect } from "@/hooks/use-typing-effect";
import { ThemeToggle } from "@/components/theme-toggle";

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
    id: 2,
    title: "TNUCHAMU Organization Platform (Main Contributor)",
    url: "https://tnuchamu.org/",
    description:
      "Global minyan coordination made simple — real-time updates, easy registration, and seamless shiva listing for every community.",
  },
  {
    id: 4,
    title: "Nihao Dashboard (Contributor)",
    url: "https://nhexpress.info",
    description:
      "A comprehensive dashboard for tracking and managing the business operations of Nihao Express.",
  },
  {
    id: 5,
    title: "Distribution Management System (DMS)",
    url: "#",
    description:
      "A wholesale distribution operations system: the software a distributor uses to run customers, price quotes, field orders, warehouse picks, invoicing, payments, and accounting reports.",
  },
  {
    id: 6,
    title: "School System",
    url: "https://sssvl.auditninjaz.com/",
    description:
      "Includes Admin, Teachers, and Student portals. The Enrollment Form is a highly configurable solution designed to give administrators full control over the entire enrollment process. Nearly every aspect, from fields and sections to layout and validation, can be customized without code, allowing schools to easily adapt the form to different requirements, grade levels, and workflows.",
  },
  {
    id: 7,
    title: "Molaro",
    url: "https://molaro.app",
    description:
      "A dental clinic operations product for Philippine practices: staff run patients, appointments, charting, labs, inventory, and clinic money in /app, while patients use a portal and guest booking. Prospects can try the same clinic UI in a browser-only /demo, and solo dentists can use the separate Molaro Free mobile app, which keeps records encrypted on the device with no account or backend.",
  },
  {
    id: 1,
    title: "Best Outfits Today (Main Contributor)",
    url: "https://app.bestoutfitstoday.com/",
    description:
      "A modern web application for fashion and outfit recommendations with an intuitive user interface.",
  },
];

const technicalSkillGroups = [
  {
    name: "Frontend",
    icon: Code2,
    skills: [
      "React.js (v18)",
      "Angular",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Bootstrap",
      "Tailwind CSS",
    ],
  },
  {
    name: "Backend",
    icon: Server,
    skills: ["Node.js", "Express.js", "Python"],
  },
  {
    name: "Databases",
    icon: Database,
    skills: ["MySQL", "PostgreSQL", "NeonDB", "Supabase"],
  },
  {
    name: "Cloud & Infrastructure as Code",
    icon: Cloud,
    skills: [
      "AWS (EKS, KMS, Lightsail)",
      "Terraform",
      "Terragrunt",
      "Kubernetes",
    ],
  },
  {
    name: "DevSecOps & Security",
    icon: Shield,
    skills: [
      "SonarQube",
      "Checkov",
      "Prowler",
      "CI/CD pipelines",
      "Secrets Management",
      "Kubernetes Network Policies",
      "Zero-Trust Networking",
    ],
  },
  {
    name: "Identity & Access Management",
    icon: KeyRound,
    skills: ["Keycloak", "Okta Identity Cloud", "SSO"],
  },
  {
    name: "Observability",
    icon: Activity,
    skills: ["Prometheus.io", "Grafana"],
  },
  {
    name: "ERP",
    icon: Boxes,
    skills: ["Odoo 18"],
  },
  {
    name: "Other",
    icon: MessageSquare,
    skills: ["WhatsApp Business Management"],
  },
];

const additionalTools = [
  "Git",
  "Postman",
  "Docker",
  "Twilio",
  "Cursor/Grok Build",
  "Grok Bot",
  "Antigravity",
  "Claude",
  "Codex",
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

type CertificateSlide = {
  title: string;
  detail?: string;
  image: string;
};

const CertificateSlider = ({ slides }: { slides: CertificateSlide[] }) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);

    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  if (slides.length === 0) {
    return null;
  }

  const slide = slides[current] ?? slides[0];
  const hasMultiple = slides.length > 1;

  return (
    <div className="space-y-3">
      <Carousel
        setApi={setApi}
        opts={{ align: "start", loop: false }}
        className="w-full"
      >
        <CarouselContent className="-ml-0">
          {slides.map((item) => (
            <CarouselItem key={item.image} className="pl-0">
              <div className="flex h-[220px] items-center justify-center overflow-hidden rounded-lg border border-border bg-white">
                <img
                  src={item.image}
                  alt={`${item.title} certificate`}
                  className="max-h-full max-w-full object-contain"
                  loading="lazy"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="flex flex-col gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-foreground">{slide.title}</p>
          {slide.detail && (
            <p className="text-sm text-muted-foreground">{slide.detail}</p>
          )}
        </div>
        {hasMultiple && (
          <div className="flex shrink-0 items-center gap-2 self-end">
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="h-11 w-11"
              onClick={() => api?.scrollPrev()}
              disabled={current === 0}
              aria-label="Previous certificate"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <p className="min-w-12 text-center text-sm text-muted-foreground">
              {current + 1} of {slides.length}
            </p>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="h-11 w-11"
              onClick={() => api?.scrollNext()}
              disabled={current === slides.length - 1}
              aria-label="Next certificate"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "experience", label: "Work", icon: Briefcase },
  { id: "skills", label: "Skills", icon: Code2 },
  { id: "education", label: "Edu", icon: GraduationCap },
  { id: "contact", label: "Contact", icon: Mail },
] as const;

const certifications: {
  title: string;
  detail?: string;
  url?: string;
  image?: string;
  related?: { title: string; detail: string; image?: string }[];
}[] = [
  {
    title: "Okta Workforce Identity (OWI) Presales Accreditation",
    detail: "Okta Workforce Identity Presales Accreditation, November 2026",
    url: "https://www.credly.com/earner/earnedbadge/86d43e66-171f-4861-9e8d-e41b29354c84",
    image: "/certificates/okta-accreditation.png",
    related: [
      {
        title: "OWI 101: Identity Focus in the Cybersecurity Landscape",
        detail: "November 22, 2026",
        image: "/certificates/okta-owi-101.png",
      },
      {
        title: "OWI 102: The Identity Security Fabric",
        detail: "November 22, 2026",
        image: "/certificates/okta-owi-102.png",
      },
      {
        title:
          "OWI 103: The Identity Security Fabric — Introduction to the Okta Secure Identity Commitment",
        detail: "November 22, 2026",
        image: "/certificates/okta-owi-103.png",
      },
      {
        title: "OWI 201: Single Sign-On (SSO) & Multi-Factor Authentication (MFA)",
        detail: "November 23, 2026",
        image: "/certificates/okta-owi-201.png",
      },
      {
        title: "OWI 202: Universal Directory",
        detail: "November 23, 2026",
        image: "/certificates/okta-owi-202.png",
      },
      {
        title: "OWI 203: Universal Directory — Lifecycle Management (LCM)",
        detail: "November 23, 2026",
        image: "/certificates/okta-owi-203.png",
      },
      {
        title: "OWI 301: Authentication Factors",
        detail: "November 23, 2026",
        image: "/certificates/okta-owi-301.png",
      },
      {
        title: "OWI 302: Policies",
        detail: "November 23, 2026",
        image: "/certificates/okta-owi-302.png",
      },
      {
        title: "OWI 303: Identity Lifecycle Specializations",
        detail: "November 23, 2026",
        image: "/certificates/okta-owi-303.png",
      },
      {
        title: "OWI 304: Core Essentials Demo",
        detail: "November 23, 2026",
        image: "/certificates/okta-owi-304.png",
      },
      {
        title: "Okta Workforce Identity (OWI) Presales Accreditation Exam",
        detail: "November 23, 2026",
        image: "/certificates/okta-owi-exam.png",
      },
    ],
  },
  {
    title: "Cloud Security Fundamentals, Palo Alto Networks",
    detail: "Course certificate of completion, November 17, 2026",
    image: "/certificates/palo-alto-cloud-security.png",
    related: [
      {
        title: "Cloud Security Fundamentals instructor-led training",
        detail: "1 hr 25 min · November 19, 2026",
        image: "/certificates/palo-alto-cloud-security-ilt.png",
      },
    ],
  },
  {
    title: "Risk Prevention, Palo Alto Networks",
    detail: "Instructor-led training, 1 hr 20 min · November 19, 2026",
    image: "/certificates/palo-alto-risk-prevention.png",
  },
  {
    title: "CCNAv7: Switching, Routing, and Wireless Essentials",
    detail: "Cisco, August 16, 2024",
    url: "https://www.credly.com/badges/34d91567-59f4-4e97-99d8-dcb8bd4ab011",
    image: "/certificates/ccna-srwe.png",
  },
];

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 767px)").matches
      : false,
  );
  const { scrollYProgress } = useScroll();
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });
  const aboutInView = useInView(aboutRef, { once: true, margin: "-100px" });

  const summaryText =
    "Full Stack Developer with proven experience contributing to live production websites, including tnuchamu.org, nhexpress.info, dms (distribution management system: url not for public), app.bestoutfitstoday.com, and sssvl.auditninjaz.com. Skilled in building responsive, user-centered interfaces with a strong focus on performance, usability, and clean code.";
  const { displayedText: typedSummary, isComplete } = useTypingEffect(
    summaryText,
    30,
    aboutInView,
    500,
  );

  const showTopNav = !isMobile || activeSection === "home";
  const showMobileNav = isMobile && activeSection !== "home";

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = isMobile && sectionId !== "home" ? 16 : 72;
      const top =
        element.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      setActiveSection(sectionId);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "home",
        "about",
        "experience",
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

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const updateMobile = () => setIsMobile(media.matches);
    updateMobile();
    media.addEventListener("change", updateMobile);
    return () => media.removeEventListener("change", updateMobile);
  }, []);

  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleCard = (cardId: string) => {
    setExpandedCard((current) => (current === cardId ? null : cardId));
  };

  return (
    <div
      className={`min-h-screen bg-background md:pb-0 ${
        showMobileNav ? "pb-24" : "pb-0"
      }`}
    >
      <nav
        className={`fixed top-0 left-0 right-0 z-50 glass-nav mobile-no-outline md:border-b md:border-white/10 transition-[opacity,transform] duration-300 ease-out ${
          showTopNav
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0 pointer-events-none md:translate-y-0 md:opacity-100 md:pointer-events-auto"
        }`}
        aria-hidden={!showTopNav}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="flex items-center justify-between h-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-bold text-xl text-primary"
            >
              MC
            </motion.div>
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-4 py-2 rounded-md text-sm font-medium capitalize transition-all duration-300 ${
                    activeSection === item.id
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "text-foreground hover-elevate"
                  }`}
                >
                  {item.id === "experience" ? "Experience" : item.id}
                </motion.button>
              ))}
            </div>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <motion.div style={{ opacity, scale }}>
        <section
          id="home"
          ref={heroRef}
          className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16 bg-background scroll-mt-20"
        >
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
                className="text-6xl md:text-8xl font-bold mb-6 text-foreground"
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
              className="text-2xl md:text-4xl font-semibold text-muted-foreground"
            >
              Full-Stack Developer
            </motion.p>
          </div>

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
        </section>
      </motion.div>

      <section id="about" ref={aboutRef} className="py-24 relative scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <AnimatedSection>
            <h2
              className="text-4xl md:text-5xl font-bold mb-12 text-center"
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
                <p className="grid">
                  <span
                    className="invisible col-start-1 row-start-1 select-none"
                    aria-hidden="true"
                  >
                    {summaryText}
                    <span className="inline-block w-0.5 h-6 ml-1" />
                  </span>
                  <span className="col-start-1 row-start-1">
                    {typedSummary}
                    {!isComplete && (
                      <span
                        className="inline-block w-0.5 h-6 bg-primary ml-1 animate-pulse"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                </p>
              </div>

              <div className="grid grid-cols-3 gap-6 mt-12">
                {[
                  { number: "1+", label: "Years Experience" },
                  { number: "2+", label: "Projects Completed" },
                  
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

      <section id="experience" className="py-24 bg-muted/30 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <AnimatedSection>
            <h2
              className="text-4xl md:text-5xl font-bold mb-16 text-center"
            >
              Experience & Projects
            </h2>
          </AnimatedSection>

          <AnimatedSection className="mb-16">
            <h3 className="text-2xl font-semibold mb-8">Training</h3>
            <Card className="max-w-3xl mx-auto p-8 hover-elevate transition-all duration-300 bg-card/50 backdrop-blur-sm border-card-border">
              <div className="flex items-start gap-4 mb-4">
                <Database className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3
                    className="text-xl font-semibold mb-1"
                  >
                    MySQL Database Training
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Technical Certification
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
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </Card>
          </AnimatedSection>

          <AnimatedSection>
            <h3
              className="text-2xl font-semibold mb-8"
            >
              Projects
            </h3>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch auto-rows-fr">
            {projects.map((project, i) => {
              const hasUrl = project.url !== "#";
              const card = (
                <Card
                  className={`group h-full flex flex-col p-6 hover-elevate transition-all duration-300 bg-card/50 backdrop-blur-sm border-card-border ${
                    hasUrl ? "cursor-pointer" : ""
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <Code2 className="w-8 h-8 text-primary" />
                    {hasUrl && (
                      <ExternalLink
                        className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <h3
                    className="text-xl font-semibold mb-3 min-h-[3.5rem] group-hover:text-primary transition-colors"
                  >
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                    {project.description}
                  </p>
                </Card>
              );

              return (
                <motion.div
                  key={project.id}
                  className="h-full"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                >
                  <motion.div
                    className="h-full"
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    {hasUrl ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        aria-label={`Open ${project.title}`}
                      >
                        {card}
                      </a>
                    ) : (
                      card
                    )}
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="skills" className="py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <AnimatedSection>
            <h2
              className="text-4xl md:text-5xl font-bold mb-16 text-center"
            >
              Skills
            </h2>
          </AnimatedSection>

          <AnimatedSection className="mb-16">
            <h3 className="text-2xl font-semibold mb-8">Technical Skills</h3>
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {technicalSkillGroups.map((group, i) => (
                <motion.div
                  key={group.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.05 }}
                >
                  <Card
                    className="h-full p-6 bg-card/50 backdrop-blur-sm"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <group.icon className="w-5 h-5 text-primary" />
                      </div>
                      <h4
                        className="font-semibold"
                      >
                        {group.name}
                      </h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className="text-xs"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection className="mb-16">
            <h3 className="text-2xl font-semibold mb-8">Soft Skills</h3>
            <div className="grid md:grid-cols-2 gap-6">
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

          <AnimatedSection>
            <Card className="p-8 bg-card/50 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Wrench className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">
                  Additional Tools, Technologies, and Methods
                </h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {additionalTools.map((tool, i) => (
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

      <section id="education" className="py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <AnimatedSection>
            <h2
              className="text-4xl md:text-5xl font-bold mb-16 text-center"
            >
              Education & Achievements
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
            <AnimatedSection>
              <Card
                className="bg-card/50 backdrop-blur-sm overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleCard("education")}
                  aria-expanded={expandedCard === "education"}
                  className="w-full p-6 text-left hover-elevate transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <GraduationCap className="w-8 h-8 text-primary" />
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-muted-foreground transition-transform ${
                        expandedCard === "education" ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                  <h3
                    className="text-xl font-semibold mt-4 mb-2"
                  >
                    BS Computer Engineering
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Batangas State University
                  </p>
                </button>
                {expandedCard === "education" && (
                  <div
                    className="px-6 pb-6 space-y-2"
                  >
                    <p className="text-sm text-muted-foreground">
                      Alangilan Campus
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      Comprehensive education in computer engineering
                      fundamentals, software development, hardware architecture,
                      and modern computing technologies.
                    </p>
                  </div>
                )}
              </Card>
            </AnimatedSection>

            {certifications.map((cert, i) => {
              const cardId = `certification-${i}`;
              const isExpanded = expandedCard === cardId;
              const slides: CertificateSlide[] = [
                ...(cert.image
                  ? [
                      {
                        title: cert.title,
                        detail: cert.detail,
                        image: cert.image,
                      },
                    ]
                  : []),
                ...(cert.related?.flatMap((item) =>
                  item.image
                    ? [
                        {
                          title: item.title,
                          detail: item.detail,
                          image: item.image,
                        },
                      ]
                    : [],
                ) ?? []),
              ];

              return (
                <AnimatedSection key={cert.title}>
                  <Card
                    className="bg-card/50 backdrop-blur-sm overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleCard(cardId)}
                      aria-expanded={isExpanded}
                      className="w-full p-6 text-left hover-elevate transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="p-3 rounded-lg bg-primary/10">
                          <Award className="w-8 h-8 text-primary" />
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 text-muted-foreground transition-transform ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </div>
                      <h3
                        className="text-xl font-semibold mt-4"
                      >
                        {cert.title}
                      </h3>
                    </button>
                    {isExpanded && (
                      <div
                        className="px-6 pb-6 space-y-4"
                      >
                        {slides.length > 0 ? (
                          <CertificateSlider slides={slides} />
                        ) : (
                          cert.detail && (
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {cert.detail}
                            </p>
                          )
                        )}
                        {cert.url && (
                          <a
                            href={cert.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                          >
                            View certificate
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    )}
                  </Card>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="py-24 bg-muted/30 scroll-mt-20"
      >
        <div className="max-w-4xl mx-auto px-6 lg:px-16 text-center">
          <AnimatedSection>
            <h2
              className="text-4xl md:text-5xl font-bold mb-6"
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

      <nav
        className={`md:hidden fixed inset-x-0 bottom-0 z-50 px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-[opacity,transform] duration-300 ease-out ${
          showMobileNav
            ? "translate-y-0 opacity-100"
            : "translate-y-full opacity-0 pointer-events-none"
        }`}
        aria-label="Mobile navigation"
        aria-hidden={!showMobileNav}
      >
        <div className="glass-nav rounded-2xl px-1.5 py-1.5 flex items-stretch justify-between gap-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                aria-label={item.id === "experience" ? "Experience" : item.id === "education" ? "Education" : item.label}
                aria-current={isActive ? "page" : undefined}
                className={`flex-1 min-w-0 flex flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 transition-all duration-300 ${
                  isActive
                    ? "bg-primary/90 text-primary-foreground shadow-md"
                    : "text-muted-foreground hover-elevate"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-[10px] font-medium leading-none truncate w-full text-center">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {showScrollTop && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className={`fixed right-4 md:bottom-8 md:right-8 z-40 ${
            showMobileNav ? "bottom-24" : "bottom-8"
          }`}
        >
          <Button
            variant="default"
            size="icon"
            onClick={scrollToTop}
            className="rounded-full shadow-lg hover:shadow-xl transition-shadow"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </Button>
        </motion.div>
      )}
    </div>
  );
}
