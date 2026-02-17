import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar } from "lucide-react";

export default function Events() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="py-20 bg-secondary text-secondary-foreground">
           <div className="container-custom text-center">
            <h1 className="heading-1 text-secondary-foreground mb-4">School Events & Gallery</h1>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Capturing moments of learning, joy, and celebration.
            </p>
          </div>
        </section>
        
        <section className="section-padding">
          <div className="container-custom">
            
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div key={item} className="card group flex flex-col h-full">
                  <div className="aspect-[4/3] bg-slate-200 relative overflow-hidden">
                     <div className="absolute inset-0 bg-slate-300 flex items-center justify-center text-slate-500">
                       Event Photo {item}
                     </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-xs font-semibold text-primary mb-3">
                      <Calendar className="w-4 h-4" />
                      <span>September {20 + item}, 2024</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors font-serif">
                       Annual Function & Prize Distribution
                    </h3>
                    <p className="text-slate-600 text-sm mb-4 flex-1">
                      A celebration of talent and academic achievements with cultural performances by students.
                    </p>
                    <button className="text-primary font-medium text-sm hover:underline text-left mt-auto">
                      View Gallery →
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
