import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="blob bg-purple-400 w-64 h-64 top-0 -left-10 mix-blend-multiply filter blur-3xl opacity-30 animation-delay-2000"></div>
        <div className="blob bg-yellow-300 w-64 h-64 -bottom-20 left-10 mix-blend-multiply filter blur-3xl opacity-30 animation-delay-4000"></div>
        <div className="blob bg-pink-400 w-64 h-64 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 mix-blend-multiply filter blur-3xl opacity-30"></div>
        <div className="blob bg-cyan-400 w-56 h-56 top-10 right-10 mix-blend-multiply filter blur-3xl opacity-30 animation-delay-2000"></div>
      </div>

      <div className="container-custom relative z-10 flex flex-col items-center text-center">
        
        {/* Savarkar Image */}
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl mb-6 animate-in zoom-in duration-700">
            <img src="/savarkar_portrait.png" alt="Swatantryaveer Savarkar" className="w-full h-full object-cover sepia-[.3]" />
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/30 backdrop-blur-sm border border-white/20 text-sm font-medium text-primary mb-6 animate-in slide-in-from-bottom-5 fade-in duration-700">
          <Sparkles className="w-4 h-4" />
          <span>नवीन शैक्षणिक वर्ष २०२६-२७ प्रवेश सुरू</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 animate-in slide-in-from-bottom-8 fade-in duration-1000">
          <span className="block text-foreground">श्री समर्थ</span>
          <span className="text-gradient block mt-2">विद्या मंदिर</span>
        </h1>

        <p className="max-w-2xl text-lg md:text-xl text-muted-foreground mb-8 animate-in slide-in-from-bottom-10 fade-in duration-1000 delay-200 leading-relaxed mx-auto">
          आधुनिक शिक्षण आणि भारतीय संस्कृतीचा सुंदर मिलाफ. 
          आमच्या शाळेत आपल्या मुलाचे भविष्य घडवा.
          <br className="hidden md:block" />
          <b>ज्ञानं परमं बलम्</b>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 animate-in slide-in-from-bottom-12 fade-in duration-1000 delay-300 justify-center">
          <Link 
            href="#admission" 
            className="px-8 py-4 rounded-full bg-primary text-white font-semibold shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 justify-center"
          >
            प्रवेश घ्या <ArrowRight className="w-5 h-5" />
          </Link>
          <Link 
            href="#about" 
            className="px-8 py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-foreground font-semibold hover:bg-white/20 transition-all duration-300 justify-center"
          >
            अधिक माहिती
          </Link>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 left-10 md:left-20 hidden lg:block float">
            <div className="glass p-4 rounded-2xl rotate-[-6deg] max-w-[200px] text-left">
                <div className="w-8 h-8 rounded-full bg-yellow-400 mb-2"></div>
                <p className="text-xs font-bold">खेळातून शिक्षण</p>
                <p className="text-[10px] text-muted-foreground">आनंददायी शिक्षण पद्धती</p>
            </div>
        </div>

        <div className="absolute bottom-1/4 right-10 md:right-20 hidden lg:block float animation-delay-2000">
            <div className="glass p-4 rounded-2xl rotate-[6deg] max-w-[200px] text-left">
                <div className="w-8 h-8 rounded-full bg-cyan-400 mb-2"></div>
                <p className="text-xs font-bold">डिजिटल क्लासरूम</p>
                <p className="text-[10px] text-muted-foreground">तंत्रज्ञानावर आधारित शिक्षण</p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
