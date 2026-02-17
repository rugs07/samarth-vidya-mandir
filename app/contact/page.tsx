import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="py-20 bg-slate-900 text-white">
           <div className="container-custom text-center">
            <h1 className="heading-1 text-white mb-4">Contact Us</h1>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              We&apos;d love to hear from you. Get in touch with us for admissions or general inquiries.
            </p>
          </div>
        </section>
        
        <section className="section-padding">
          <div className="container-custom grid lg:grid-cols-2 gap-12 lg:gap-24">
             {/* Contact Info */}
             <div>
               <h2 className="heading-2 mb-8">Get In Touch</h2>
               
               <div className="space-y-8">
                 <div className="flex flex-col sm:flex-row gap-4">
                   <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                     <MapPin className="w-6 h-6" />
                   </div>
                   <div>
                     <h3 className="font-bold text-lg mb-1">Our Location</h3>
                     <p className="text-slate-600">
                       123 Vidya Path, Sawantwadi,<br />
                       Sindhudurg, Maharashtra - 416510
                     </p>
                   </div>
                 </div>
                 
                 <div className="flex flex-col sm:flex-row gap-4">
                   <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                     <Phone className="w-6 h-6" />
                   </div>
                   <div>
                     <h3 className="font-bold text-lg mb-1">Phone Number</h3>
                     <p className="text-slate-600">+91 98765 43210</p>
                     <p className="text-slate-500 text-sm">Mon-Sat 9am to 6pm</p>
                   </div>
                 </div>
                 
                 <div className="flex flex-col sm:flex-row gap-4">
                   <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                     <Mail className="w-6 h-6" />
                   </div>
                   <div>
                     <h3 className="font-bold text-lg mb-1">Email Address</h3>
                     <p className="text-slate-600">info@shrisamarthvidyamandir.edu.in</p>
                     <p className="text-slate-600">admissions@shrisamarthvidyamandir.edu.in</p>
                   </div>
                 </div>
                 
                 <div className="flex flex-col sm:flex-row gap-4">
                   <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                     <Clock className="w-6 h-6" />
                   </div>
                   <div>
                     <h3 className="font-bold text-lg mb-1">School Hours</h3>
                     <p className="text-slate-600">Monday - Friday: 7:30 AM - 2:00 PM</p>
                     <p className="text-slate-600">Saturday: 7:30 AM - 12:00 PM</p>
                   </div>
                 </div>
               </div>
             </div>
             
             {/* Contact Form */}
             <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
               <h2 className="heading-3 mb-6">Send us a Message</h2>
               <form className="space-y-4">
                 <div className="grid sm:grid-cols-2 gap-4">
                   <div className="space-y-2">
                     <label htmlFor="first-name" className="text-sm font-medium">First name</label>
                     <input id="first-name" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" placeholder="John" />
                   </div>
                   <div className="space-y-2">
                     <label htmlFor="last-name" className="text-sm font-medium">Last name</label>
                     <input id="last-name" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" placeholder="Doe" />
                   </div>
                 </div>
                 <div className="space-y-2">
                   <label htmlFor="email" className="text-sm font-medium">Email</label>
                   <input id="email" type="email" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" placeholder="john@example.com" />
                 </div>
                 <div className="space-y-2">
                   <label htmlFor="message" className="text-sm font-medium">Message</label>
                   <textarea id="message" className="min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" placeholder="How can we help you?" />
                 </div>
                 <button type="button" className="btn btn-primary w-full">Send Message</button>
               </form>
             </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
