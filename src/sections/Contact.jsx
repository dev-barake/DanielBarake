import { AlertCircle, CheckCircle, Mail, MapPin, Send } from "lucide-react";
import {Button} from "@/components/Button";
import { useState } from "react";
import emailjs from "@emailjs/browser"

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "ddaniel4582@gmail.com",
    href: "mailto:ddaniel4582@gmail.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Kisii, Kenya",
    href: "#",
  },
];

export const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email:"",
        message:""
    });

    const[isLoading,setIsLoading] = useState(false);
    const[submitStatus,setSubmitStatus] = useState({
        type:null, //sucess pr error
        message:""
    });

    const handleSubmit = async (e) =>{
        e.preventDefauly();

        setIsLoading(true);
        setSubmitStatus({type:null,message:""});
        try{
            const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
            const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
            const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

            if(!serviceId || !templateId || !publicKey){
                throw new Error(
                    "EmailJS configuration is missing. Please check your environment variables."
                )
            }
            await emailjs.send(serviceId,templateId,{
                name:formData.name,
                email:formData.email,
                message:formData.message,
            },publicKey);

            setSubmitStatus({
                type:"success",
                message:"Message sent successfully! I'll get back to you soon."
            });
            setFormData({name:"",email:"",message:""});
        }catch(error){
            console.error("EmailJS error:", error);
             setSubmitStatus({
                type:"error",
                message:"Failed to send message. Please try again later."
            });
        }finally{
            setIsLoading(false);
        }
    }


  return (
    <section id="contact" className="w-full max-w-full py-32 relative overflow-x-clip overflow-y-hidden">
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        {/* background glows */}
        <div className="absolute top-1/4 left-1/4  w-96 h-96 bg-primary/5 rounded-full blur-3xl"/>
        <div className="absolute bottom-1/4 right-1/4  w-64 h-64 bg-heghlight/5 rounded-full blur-3xl "/>
      </div>

      <div className="container w-full max-w-full mx-auto px-6 relative z-10">

            {/* Section header */}
        <div className="text-center w-full max-w-3xl mx-auto mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase aminate-fade-in">
           Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Let's build
            <span className="font-serif italic font-normal text-white">
              {" "}
              something great.
            </span>
          </h2>
          <p className="text-muted-foreground animated-fade-in animation-duration-100">
            Have a project in mind? I'd love to hear about it. Send me a message and let's discuss how we can work together.
          </p>
        </div>
        <div className="grid grid-cols-1 w-full min-w-0 max-w-2xl lg:max-w-5xl mx-auto lg:grid-cols-2 gap-12">
            <div className="w-full min-w-0 max-w-full glass p-8 rounded-3xl border border-primary/30 animate-fade-in animation-delay-300">
                <form action="" onSubmit={handleSubmit} className="w-full min-w-0 space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                        <input 
                            id="name"  
                            type="text"
                            required
                            placeholder="Your name.."
                            value={formData.name}
                            onChange={(e) => setFormData({...formData,name:e.target.value})}
                            className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" 
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                        <input 
                            id="email" 
                            type="text"
                            required
                            placeholder="your@email.com"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData,email:e.target.value})}
                            className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"  
                        />
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                        <textarea 
                            id="message" 
                            type="text"
                            required
                            rows={5}
                            placeholder="Your message.."
                            value={formData.message}
                            onChange={(e) => setFormData({...formData,message:e.target.value})}
                            className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"  
                        />
                    </div>
                    <Button className="w-full" type="submit" size="lg" disable={isLoading}>
                        {isLoading ? (<>Sending...</>) : <>Send Message
                        <Send className="w-5 h-5"/></>}
                        
                    </Button>
                    {submitStatus.type &&(
                        <div className={`flex items-center gap-3 p-4 rounded-xl ${submitStatus.type ==="success" ? "bg-green-500/10 border border-green-500/20 text-green-400" :"bg-red-500/10 border border-red-500/20 text-red-400"}`}>

                            {submitStatus.type === "success" ? (<CheckCircle className="w-5 h-5 shrink-0" />) : (
                                <AlertCircle className="w-5 h-5 shrink-0" />
                            )}
                            <p className="text-sm">{submitStatus.message}</p>

                        </div>
                    )}
                </form>
            </div>
            {/* contact info */}
            <div className="w-full min-w-0 max-w-full space-y-6 animate-fade-in animation-delay-400">
                <div className="w-full min-w-0 glass rounded-3xl p-8">
                    <h3 className="text-xl font-semibold mb-6">
                        Contact Information
                    </h3>
                    <div className="space-y-4">
                        {contactInfo.map((item,itemIndex)=> (
                            <a 
                                href={item.href} 
                                key={itemIndex}
                                className="flex w-full min-w-0 items-center gap-4 p-4 rounded-xl hover:bg-surface transition-colors"
                            >
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">

                                <item.icon className="w-5 h-5 text-primary"/>

                                </div>
                                <div className="min-w-0 flex-1">
                                    <div className="text-sm text-muted-foreground">
                                        {item.label}
                                    </div>
                                    <div className="font-medium break-words">
                                        {item.value}
                                    </div>
                                </div>

                            </a>
                        )) }

                    </div>

                </div>

                {/* Availability Cardd */}
                <div className="w-full min-w-0 glass rounded-3xl p-8 border border-primary/30">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"/>
                        <span className="font-medium">Currently Available</span>
                    </div>
                    <p className="text-muted-foreground text-sm">
                        I'm currently open to new opportunities and exciting projects. Whether you need a full-time dev or a freelance consultant, let's talk!
                    </p>
                </div>

            </div>
        </div>
        </div>
    </section>
  );
};
