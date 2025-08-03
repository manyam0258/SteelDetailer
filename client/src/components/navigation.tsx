import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-steel-blue">Arteras Inc</h1>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button 
                onClick={() => scrollToSection("home")}
                className="text-gray-700 hover:text-steel-blue px-3 py-2 text-sm font-medium transition-colors"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("services")}
                className="text-gray-700 hover:text-steel-blue px-3 py-2 text-sm font-medium transition-colors"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className="text-gray-700 hover:text-steel-blue px-3 py-2 text-sm font-medium transition-colors"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("projects")}
                className="text-gray-700 hover:text-steel-blue px-3 py-2 text-sm font-medium transition-colors"
              >
                Projects
              </button>
              <button 
                onClick={() => scrollToSection("testimonials")}
                className="text-gray-700 hover:text-steel-blue px-3 py-2 text-sm font-medium transition-colors"
              >
                Testimonials
              </button>
              <Button 
                onClick={() => scrollToSection("contact")}
                className="bg-steel-blue text-white hover:bg-blue-700"
              >
                Contact
              </Button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-steel-blue"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <button 
              onClick={() => scrollToSection("home")}
              className="block w-full text-left text-gray-700 hover:text-steel-blue px-3 py-2 text-base font-medium"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection("services")}
              className="block w-full text-left text-gray-700 hover:text-steel-blue px-3 py-2 text-base font-medium"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection("about")}
              className="block w-full text-left text-gray-700 hover:text-steel-blue px-3 py-2 text-base font-medium"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection("projects")}
              className="block w-full text-left text-gray-700 hover:text-steel-blue px-3 py-2 text-base font-medium"
            >
              Projects
            </button>
            <button 
              onClick={() => scrollToSection("testimonials")}
              className="block w-full text-left text-gray-700 hover:text-steel-blue px-3 py-2 text-base font-medium"
            >
              Testimonials
            </button>
            <Button 
              onClick={() => scrollToSection("contact")}
              className="w-full bg-steel-blue text-white hover:bg-blue-700 mt-2"
            >
              Contact
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
