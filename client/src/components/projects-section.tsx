import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Cruise Terminal 3",
    location: "Cape Canaveral, FL 32920",
    description: "Complete structural steel detailing for a modern cruise terminal facility, including complex curved steel framework and passenger boarding bridges.",
    image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    tags: ["Steel Detailing", "BIM Modeling", "Connection Design"]
  },
  {
    title: "AALW Self Storage",
    location: "1375 Progresso Drive, Fort Lauderdale, Florida",
    description: "Multi-story self storage facility with pre-engineered metal building design and comprehensive steel detailing for efficient construction.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    tags: ["PEMB", "Steel Detailing", "Fabrication Drawings"]
  },
  {
    title: "Woodlands Church",
    location: "190 Hoover Ave, Plover, Wisconsin 54467",
    description: "Contemporary church facility featuring complex architectural steel work including curved beams and custom connection details for the worship space.",
    image: "https://images.unsplash.com/photo-1520637836862-4d197d17c95a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    tags: ["Architectural Steel", "Connection Design", "BIM Modeling"]
  }
];

export default function ProjectsSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % projects.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-steel-blue uppercase tracking-wide mb-4">OUR PROJECTS</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Featured Work</h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Showcasing our expertise through successful steel detailing projects across various industries
          </p>
        </div>

        {/* Project Carousel */}
        <div className="relative">
          <div className="overflow-hidden rounded-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {projects.map((project, index) => (
                <div key={index} className="w-full flex-shrink-0">
                  <Card className="bg-white shadow-xl border-0">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                      <CardContent className="p-8 lg:p-12 flex flex-col justify-center">
                        <h4 className="text-3xl font-bold text-gray-900 mb-4">{project.title}</h4>
                        <div className="mb-6">
                          <p className="text-sm font-semibold text-steel-blue mb-2">LOCATION</p>
                          <p className="text-gray-600">{project.location}</p>
                        </div>
                        <p className="text-gray-600 mb-8 leading-relaxed">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-3">
                          {project.tags.map((tag, tagIndex) => (
                            <span 
                              key={tagIndex}
                              className="bg-steel-blue/10 text-steel-blue px-3 py-1 rounded-full text-sm font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </CardContent>
                      <div className="relative h-64 lg:h-auto">
                        <img 
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-steel-blue/20 to-transparent"></div>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Navigation */}
          <Button
            variant="outline"
            size="icon"
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 shadow-lg z-10"
          >
            <ChevronLeft size={20} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 shadow-lg z-10"
          >
            <ChevronRight size={20} />
          </Button>

          {/* Carousel Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide ? 'bg-steel-blue' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <Button 
            onClick={() => scrollToSection("contact")}
            className="bg-steel-blue hover:bg-blue-700 text-white px-8 py-4 font-semibold"
          >
            View More Projects <ArrowRight className="ml-2" size={16} />
          </Button>
        </div>
      </div>
    </section>
  );
}
