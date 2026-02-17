"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeatureCard from "@/components/FeatureCard";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import { BookOpen, Users, Trophy, Computer, Lightbulb, Music } from "lucide-react";

export default function Home() {
  const features = [
    {
      title: "अनुभवी शिक्षक",
      description: "उच्च शिक्षित आणि अनुभवी शिक्षकांचे मार्गदर्शन.",
      icon: Users,
      delay: "animation-delay-2000"
    },
    {
      title: "आधुनिक प्रयोगशाळा",
      description: "विज्ञानाचे प्रयोग करण्यासाठी सुसज्ज प्रयोगशाळा.",
      icon: Lightbulb,
    },
    {
      title: "डिजिटल क्लासरूम",
      description: "ई-लर्निंग आणि ऑडिओ-व्हिज्युअल साधनांचा वापर.",
      icon: Computer,
      delay: "animation-delay-4000"
    },
    {
      title: "खेळ आणि व्यायाम",
      description: "मैदानी खेळांसाठी मोठे क्रीडांगण आणि प्रशिक्षण.",
      icon: Trophy,
    },
    {
      title: "कला आणि संस्कृती",
      description: "गायन, वादन आणि नृत्य कला गुणांना वाव.",
      icon: Music,
    },
    {
      title: "ग्रंथालय",
      description: "हजारो पुस्तकांचे संग्रह असलेले समृद्ध वाचनालय.",
      icon: BookOpen,
      delay: "animation-delay-2000"
    }
  ];

  return (
    <main className="min-h-screen relative selection:bg-primary selection:text-white max-w-[1700px] mx-auto">
      <Navbar />
      
      <Hero />
      
      {/* Features Section */}
      <section id="features" className="py-24 relative z-10">
        <div className="container-custom">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold font-serif text-foreground">
              शाळेची <span className="text-gradient">वैशिष्ट्ये</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              आमच्या शाळेत विद्यार्थ्यांच्या सर्वांगीण विकासासाठी अनेक सुविधा उपलब्ध आहेत.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FeatureCard 
                key={index}
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
                delay={feature.delay}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 relative z-10 bg-secondary/5">
         <div className="container-custom">
            <Gallery />
         </div>
      </section>

      {/* About/CTA Section */}
      <section id="about" className="py-24 relative overflow-hidden backdrop-blur-sm bg-black/5 dark:bg-white/5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10"></div>
        
        <div className="container-custom">
          <div className="glass rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-12 border border-white/20">
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                प्रवेश प्रक्रिया <span className="text-primary">२०२६-२७</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                येत्या शैक्षणिक वर्षासाठी प्रवेश प्रक्रिया सुरू झाली आहे. 
                मर्यादित जागा उपलब्ध आहेत. आजच आपल्या पाल्याचा प्रवेश निश्चित करा.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="px-8 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/25">
                  ऑनलाइन फॉर्म भरा
                </button>
                <button className="px-8 py-3 rounded-xl border border-primary/20 hover:bg-primary/5 font-semibold text-primary transition-all">
                  माहिती पत्रक
                </button>
              </div>
            </div>
            
            <div className="flex-1 relative h-64 w-full md:h-auto md:min-h-[300px] rounded-2xl overflow-hidden shadow-2xl skew-y-3 hover:skew-y-0 transition-transform duration-500 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
               <div className="text-center text-white p-6">
                  <h3 className="text-2xl font-bold mb-2">श्री समर्थ विद्या मंदिर</h3>
                  <p>गुणवत्ता आणि संस्कार</p>
                  <div className="mt-4 w-16 h-16 bg-white/20 backdrop-blur-md rounded-full mx-auto flex items-center justify-center border border-white/30">
                    <BookOpen className="w-8 h-8 text-white" />
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
