import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-black/20 backdrop-blur-lg pt-16 pb-8 border-t border-white/10 text-white overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
         <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
         <div className="absolute top-0 left-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
      </div>

      <div className="">
        <div className="grid grid-cols-1 md:grid-cols-3 mx-auto gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1 space-y-4 text-center md:text-left">
            <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-white to-secondary inline-block">
              श्री समर्थ विद्या मंदिर
            </h2>
            <p className="text-white/70 text-sm leading-relaxed">
              विद्यार्थ्यांच्या सर्वांगीण विकासासाठी कटिबद्ध. 
              परंपरा आणि आधुनिकतेचा संगम.
            </p>
            <div className="flex space-x-4 pt-2 justify-center md:justify-start">
              <Link href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                <Facebook className="w-5 h-5 text-white" />
              </Link>
              <Link href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                <Instagram className="w-5 h-5 text-white" />
              </Link>
              <Link href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                <Twitter className="w-5 h-5 text-white" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold mb-6 flex items-center justify-center md:justify-start gap-2">
              <span className="w-1 h-6 bg-secondary rounded-full"></span>
              महत्वाचे दुवे
            </h3>
            <ul className="space-y-3">
              {["मुख्यपृष्ठ", "आमच्याबद्दल", "प्रवेश प्रक्रिया", "फोटो गॅलरी", "विद्यार्थी कोपरा"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-white/70 hover:text-white hover:translate-x-1 transition-all duration-200 block text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-1 md:col-span-2 text-center md:text-left">
            <h3 className="text-lg font-semibold mb-6 flex items-center justify-center md:justify-start gap-2">
              <span className="w-1 h-6 bg-primary rounded-full"></span>
              संपर्क साधा
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start justify-center md:justify-start gap-4 text-sm text-white/80">
                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-1" />
                <span>
                  श्री समर्थ विद्या मंदिर,<br />
                  टिळक रोड, शिवाजी नगर,<br />
                  पुणे - ४११००५
                </span>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-4 text-sm text-white/80">
                <Phone className="w-5 h-5 text-secondary shrink-0" />
                <span>+९१ ९८७६५ ४३२१०</span>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-4 text-sm text-white/80">
                <Mail className="w-5 h-5 text-secondary shrink-0" />
                <span>info@shrisamarthvidyamandir.edu.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-sm text-white/50">
          <p>© २०२६ श्री समर्थ विद्या मंदिर. सर्व हक्क राखीव.</p>
          <p className="mt-2 text-xs">Designed with ❤️ & AI</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
