import { Code2, Lightbulb, Rocket, Users } from "lucide-react"

const highlights = [
    {
        icon:Code2,
        title:"Clean Code",
        description:"Organized, readable code that is easier to maintain and build on."
    },
    {
        icon:Rocket,
        title:"Performance",
        description:"Fast, responsive experiences across browsers and mobile devices."
    },
    {
        icon:Users,
        title:"Collaboration",
        description:"Clear communication and a practical approach to turning ideas into products."
    },
    {
        icon:Lightbulb,
        title:"Innovation",
        description:"Curious about better tools, workflows, and solutions to real problems."
    },
]






export const About = () => {
    return( 
        <section id="about" className="py-32 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-col-2 gap-16 items-center">
                    {/* Left column */}
                    <div className="space-y-8">
                        <div className="animate-fade-in">
                            <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">About Me</span>
                        </div>
                        
                   
                        <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
                            Building the future,
                            <span className="font-serif italic font-normal text-white"> one component at a time.</span>
                        </h2>

                        <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
                            <p>I'm Daniel Barake, a software engineer who enjoys turning complex ideas into clear, reliable products. My work spans responsive web applications and mobile experiences designed around real user needs.</p>
                            <p>On the web, I build with React, Next.js, and TypeScript, with attention to performance, accessibility, and maintainable architecture.</p>
                            <p>I also develop mobile applications with Flutter and Dart, creating consistent cross-platform experiences that feel natural to use.</p>
                        </div>
                            {/* Mission statement */}
                        <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
                            <p className="text-lg font-medium italic text-foreground">
                                I care about the details that make software feel effortless: clear interfaces, thoughtful interactions, and a solid foundation that can grow with the people using it.
                            </p>
                        </div>
                     </div>

                     {/* right column highlights*/}
                     <div className="grid sm:grid-cols-2 gap-6">
                        {highlights.map((items,index) =>(
                            <div key={index} className="glass p-6 rounded-2xl animate-fade-in"
                            style={{animationDelay:`${(index + 1) * 100}ms`}}
                            >
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                                    <items.icon className="w-6 h-6 text-primary"/>
                                </div>
                                <h3 className="text-lg font-semibold mb-2">{items.title}</h3>
                                <p className="text-sm text-muted-foreground">{items.description}</p>
                            </div>
                        ))}
                     </div>
                </div>
            </div>
        </section>
    );
};