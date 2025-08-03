import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function AboutSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-semibold text-steel-blue uppercase tracking-wide mb-4">ABOUT US</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Starting with the right idea</h3>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We have an expertise in delivering steel staircase detailing, ladders and stairs, handrails and guardrails, pipe and racks, etc. amongst other metal building products. Structural steel detailing services involves the creation of detailed drawings for steel fabricators and Erection drawings for steel erectors.
            </p>
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-steel-blue">500+</div>
                <div className="text-sm text-gray-600">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-steel-blue">15+</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
            </div>
            <Button 
              onClick={() => scrollToSection("contact")}
              className="bg-steel-blue hover:bg-blue-700 text-white px-8 py-4 font-semibold"
            >
              Learn More <ArrowRight className="ml-2" size={16} />
            </Button>
          </div>
          
          <div className="space-y-6">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Steel construction expertise"
                className="rounded-2xl shadow-2xl w-full"
              />
              <div className="absolute inset-0 bg-steel-blue/20 rounded-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
