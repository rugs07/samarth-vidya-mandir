import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="py-20 bg-primary text-white">
          <div className="container-custom text-center">
            <h1 className="heading-1 text-white mb-4">About Our School</h1>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto">
              Dedicated to building character and intellect since 1995.
            </p>
          </div>
        </section>
        
        <section className="section-padding">
           <div className="container-custom grid md:grid-cols-2 gap-12 items-center">
             <div>
               <h2 className="heading-2 mb-6">Our Mission</h2>
               <p className="text-body text-slate-600 mb-6">
                 At Shri Samarth Vidya Mandir, our mission is to provide an environment that fosters intellectual curiosity, critical thinking, and a love for learning. We aim to develop responsible citizens who are grounded in their values and ready to face the challenges of the modern world.
               </p>
               <h2 className="heading-2 mb-6">Our Vision</h2>
               <p className="text-body text-slate-600">
                 To be a center of excellence in education that nurtures the unique potential of every child, empowering them to become compassionate leaders and lifelong learners.
               </p>
             </div>
             <div className="bg-slate-200 rounded-xl aspect-square flex items-center justify-center text-slate-500">
               School Building / Students Image
             </div>
           </div>
        </section>
        
        <section className="section-padding bg-slate-50">
          <div className="container-custom text-center">
             <h2 className="heading-2 mb-12">Principal&apos;s Message</h2>
             <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-100 relative">
               <div className="text-4xl text-primary absolute top-6 left-6 opacity-20 font-serif">“</div>
               <p className="text-lg text-slate-700 italic mb-6">
                 Education is not just about academic achievements; it is about character building and holistic development. We strive to create a nurturing environment where every student feels valued and inspired to dream big.
               </p>
               <div className="font-bold text-primary">Mr. Principal Name</div>
               <div className="text-sm text-slate-500">Principal, Shri Samarth Vidya Mandir</div>
             </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
