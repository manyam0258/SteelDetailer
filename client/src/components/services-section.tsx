import { Card, CardContent } from "@/components/ui/card";
import { Compass, Link, Box, Warehouse } from "lucide-react";

const services = [
  {
    icon: Compass,
    title: "Steel Detailing",
    description: "Comprehensive structural steel drawings and fabrication details",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
  },
  {
    icon: Link,
    title: "Connection Design",
    description: "Engineered steel connections and joint specifications",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
  },
  {
    icon: Box,
    title: "BIM & Pre-Construction Modelling",
    description: "3D modeling and clash detection for efficient construction",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
  },
  {
    icon: Warehouse,
    title: "PEMB",
    description: "Pre-engineered metal building design and detailing",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-steel-blue uppercase tracking-wide mb-4">OUR SERVICES</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">We offer you the best services</h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive steel detailing solutions with cutting-edge technology and industry expertise
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group bg-gray-50 hover:bg-steel-blue hover:text-white transition-all duration-300 hover:shadow-2xl hover:scale-105 border-0">
              <CardContent className="p-8">
                <div className="mb-6 overflow-hidden rounded-xl">
                  <img 
                    src={service.image}
                    alt={service.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="text-center">
                  <service.icon className="text-4xl text-steel-blue group-hover:text-white mb-4 mx-auto" size={48} />
                  <h4 className="text-xl font-bold mb-3">{service.title}</h4>
                  <p className="text-gray-600 group-hover:text-gray-200">{service.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
