import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";
// Sample testimonial data — replace the copy and avatar paths with real testimonials later.
const testimonials = [
  {
    quote:
      "Daniel turned our idea into a clear, polished product and kept the process easy to follow from start to finish.",
    author: "Sample Client",
    role: "Web Platform Project",
    avatar: "/hero.jpg",
  },
  {
    quote:
      "What stood out was Daniel's attention to detail. The interface felt thoughtful, responsive, and easy to use.",
    author: "Sample Collaborator",
    role: "Product Collaboration",
    avatar: "/hero.jpg",
  },
  {
    quote:
      "Daniel brought both technical skill and practical thinking to the project, especially when turning feedback into improvements.",
    author: "Sample Project Partner",
    role: "Digital Product Project",
    avatar: "/hero.jpg",
  },
  {
    quote:
      "The final experience was fast, clean, and aligned with what we wanted to achieve. I would gladly work with Daniel again.",
    author: "Sample Client",
    role: "Mobile Application Project",
    avatar: "/hero.jpg",
  },
];

export const Testimonials = () => {

    const[activeIndex,setActiveIndex] = useState(0);
    const next = ()=>{
        setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }
    const previous = ()=>{
        setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    }

  return (
    <section id="testimonials" className="py-32 relative overflow-hidden">
      {/* background glows */}
      <div className="absolute top-1/2 left-1/2  w-200 h-200 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 relative z-10">

            {/* Section header */}
        <div className="text-center max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase aminate-fade-in">
           What People Say
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Kind words from
            <span className="font-serif italic font-normal text-white">
              {" "}
              amazing people.
            </span>
          </h2>
        </div>

        {/* Testimonials carousel */}
        <div className="max-w-4x mx-auto">
            <div className="relative">
                {/* main testionial */}
                <div className="glass p-8 rounded-3xl md:p-12 glow-border animate-fade-in animation-delay-200">
                    <div className="absolute -top-4 left-8 w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                        <Quote className="w-6 h-6 text-primary-foreground"/>
                    </div>
                    <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-8 pt-4"> "{testimonials[activeIndex].quote}"</blockquote>
                    <div className="flex items-center gap-4">
                        <img src={testimonials[activeIndex].avatar} alt={testimonials[activeIndex].author} 
                        className="w-14 h-14 rounded-full object-cover ring-2 ring-primary/20"
                        />
                        <div >
                            <div className="font-semibold">{testimonials[activeIndex].author}</div>
                            <div className="text-sm text-muted-foreground">{testimonials[activeIndex].role}</div>
                        </div>
                    </div>
                </div>

                {/* Testimonial Nav */}
                <div className="flex items-center justify-center gap-4 mt-8">
                    <button 
                    className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
                    onClick={previous}
                    >
                        <ChevronLeft/>
                    </button>
                    <div className="flex gap-2">
                        {testimonials.map((_,index) =>(
                        <button 
                        onClick={() => setActiveIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${index === activeIndex ? "w-8 bg-primary" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"}`}/>
                    ))}</div>

                    <button 
                    className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
                    onClick={next}
                    >
                        <ChevronRight/>
                    </button>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};
