import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Arteras has always been willing to accept the standards that we look for in detailing and make changes to our prints when we have asked. I understand that making those changes and meeting our deadlines may not always be easy, and everything has been going well with your prints. We are excited about the partnership with Arteras.",
    author: "Client Representative",
    company: "Construction Partner"
  },
  {
    quote: "Arteras has consistently provided excellent service to 5 Star Fabrications, Inc. They are a professional, timely and thorough Steel Detailing Company. They operate on a professional level, are competitively priced and are easy to work with. We highly recommend Arteras for Steel Detailing.",
    author: "Project Manager",
    company: "5 Star Fabrications, Inc."
  },
  {
    quote: "We have partnered with Arteras on a number of projects over the last year and they have delivered quality and timeliness on every occasion, exhibited knowledge in their field, RFI's and Submittals have been delivered within agreed schedule, with zero delays.",
    author: "Operations Director",
    company: "Steel Fabrication Company"
  }
];

export default function TestimonialsSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-steel-blue uppercase tracking-wide mb-4">FEEDBACK</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Customer Testimonials</h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear what our clients say about our professional steel detailing services
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <Card className="bg-gray-50 border-0 max-w-4xl mx-auto">
                    <CardContent className="p-8 md:p-12 text-center">
                      <div className="text-steel-blue mb-6">
                        <Quote size={48} className="mx-auto" />
                      </div>
                      <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 italic">
                        "{testimonial.quote}"
                      </p>
                      <div className="flex items-center justify-center">
                        <div className="text-center">
                          <h4 className="font-bold text-lg text-gray-900">{testimonial.author}</h4>
                          <p className="text-gray-600">{testimonial.company}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonial Navigation */}
          <Button
            variant="outline"
            size="icon"
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-50 text-gray-800 shadow-lg z-10"
          >
            <ChevronLeft size={20} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-50 text-gray-800 shadow-lg z-10"
          >
            <ChevronRight size={20} />
          </Button>

          {/* Testimonial Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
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
      </div>
    </section>
  );
}
