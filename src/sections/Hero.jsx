import { ArrowRight, ChevronDown, Download } from "lucide-react";
import { Button } from "@/components/Button";
import { socialLinks } from "@/data/socialLinks";

const skills = [
    "React",
    "SQLite",
    "Dart",
    "Flutter",
    "Vercel",
    "Firebase",
    "Supabase",
    "PostgreSQL",
    "Tailewind CSS",
    "Git",
    "Prisma",
    "PHP",
    "Docker",
    "Node.js",
    "JavaScript",
    "TypeScript"
];


export const Hero = () => {
    return <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
            <img src="/hero.jpg" alt="hero image" className="w-full h-full object-cover opacity-40"/>
            <div className="absolute inset-0 bg-linear-to-b from-background/20 via-background/80 to-background"/>
        </div>

        {/*Green Dots  */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(30)].map((_,i)=>(
                <div key={i} className="absolute w-1.5 h-1.5 rounded-full opacity-60" style={{
                    backgroundColor:"#20b2a6",
                    left:`${Math.random()*100}%`,
                    top:`${Math.random()*100}%`,
                    animation: `slow-drift ${15 + Math.random() *20}s ease-in-out infinite`,
                    animationDelay:`${Math.random() *5}s`
                }}></div>
            ))}
        </div>

        {/* Content */}
        <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/*Left column Text content  */}
                <div className="space-y-8">
                    <div className="animate-fade-in">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                        <span className="w-2 h-2 bg-primary rounded-full animate-pulse"/>Software Engineer · Web & Mobile Developer                       
                        </span>
                    </div>

                    {/* Headline */}
                    <div className="space-y-4">
                        <h1 className="text-5xl md:text-6xl lg:text-7xl fornt-bold leading-tight animate-fade-in animation-delay-100">
                            Crafting <span className="text-primary glow-text">digital</span><br />
                            experiences with <br />
                            <span className="font-serif italic font-normal text-white">precision.</span>
                        </h1>
                        <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-200">
                            I'm Daniel Barake, a software engineer focused on building thoughtful digital products across web and mobile. I work with React, Next.js, TypeScript, Flutter, and Dart to turn ideas into fast, practical experiences.
                        </p>
                    </div>
                     {/* CTA */}
                    <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
                       <Button href="#contact" size="lg">
                        Contact Me <ArrowRight className="w-5 h-5" />
                       </Button>
                       <a
                        href="/cv.pdf"
                        download
                        className="download-cv group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-primary/30 bg-surface/50 px-8 py-4 text-lg font-medium text-primary backdrop-blur-sm transition-colors duration-300 hover:bg-primary hover:text-primary-foreground"
                        aria-label="Download CV"
                       >
                        <svg
                          className="pointer-events-none absolute inset-0 h-full w-full"
                          viewBox="0 0 200 60"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                        >
                          <rect
                            x="1"
                            y="1"
                            width="198"
                            height="58"
                            rx="29"
                            fill="none"
                            className="download-border-path"
                          />
                        </svg>
                        <span className="relative flex items-center gap-2">
                          Download CV
                          <Download className="download-icon w-5 h-5 animate-bounce" />
                        </span>
                       </a>
                    </div>
                    {/* Social liks */}
                    <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
                        <span className="text-sm text-muted-foreground">Folloe Me:</span>
                        {socialLinks.map((social) => {
                            const SocialIcon = social.icon;

                            return (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={social.label}
                                    className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                                >
                                    <SocialIcon className="w-5 h-5" />
                                </a>
                            );
                        })}
                    </div>
                </div>
                {/* Right column Profile Image */}
                <div className="relative animate-fade-in animation-delay-300">
                    {/* profile Image */}
                    <div className="relative max-w-md mx-auto">
                        <div className="absolute inset-0 rounded-3xl bg-linear-to-br from-primary/30 via-transparent to-primary/10 blur-2xl animated-pulse"/>
                        <div className="relative glass rounded-3xl p-2 glow-border">
                            <img src="" alt=""  className="w-full aspect-4/5 object-cover rounded-2xl"/>

                            {/* Floating Badge */}
                            <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                                <div className="flex items-center gap-3">
                                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"/>
                                    <span className="text-sm font-medium">Available for work</span>
                                </div>
                            </div>
                            {/* Stats Badge */}
                            <div className="absolute -to-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500">
                                <div className="text-2xl font-bold text-primary">5+</div>
                                <div className="text-xs text-muted-foreground">Years Exp.</div>
                            </div>
                        </div>
                    </div>
                </div>
                
            </div>
            {/* Skillss section */}
            <div className="mt-20 animate-fade-in animation-delay-600">
                <p className="text-sm text-muted-foreground mb-6 text-center">Technologies I work with</p>
                <div className="relatve overflow-hidden">
                    <div className="flex animate-marquee">
                        {[...skills,...skills].map((skill,index) => (
                        <div key={index} className="shrink-0 px-8 py-4">
                            <span className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">{skill}</span>
                        </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animation-delay-800">
            <a href="#about" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary">
                <span className="text-xs uppercase tracking-wider">Scroll</span>
                <ChevronDown className="w-6 h-6 animate-bounce"/>
            </a>
        </div>

    </section>
} 