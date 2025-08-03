import { Card, CardContent } from "@/components/ui/card";
import { Settings, Box, Building, Compass, Calculator, Award, Tag } from "lucide-react";

const software = [
  { icon: Settings, name: "AutoCAD" },
  { icon: Box, name: "Tekla Structures" },
  { icon: Building, name: "Revit" },
  { icon: Compass, name: "SDS/2" },
  { icon: Calculator, name: "MBS" }
];

const affiliations = [
  { icon: Tag, name: "AISC", description: "American Institute of Steel Construction" },
  { icon: Award, name: "NISD", description: "National Institute for Steel Detailing" }
];

export default function SoftwareAffiliations() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Software Section */}
          <div className="text-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-8">Software</h3>
            <p className="text-lg text-gray-600 mb-8">We utilize industry-leading software to deliver precise and efficient steel detailing solutions</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {software.map((item, index) => (
                <Card key={index} className="bg-gray-50 hover:shadow-lg transition-shadow border-0">
                  <CardContent className="p-6">
                    <div className="h-16 bg-steel-blue/10 rounded-lg flex items-center justify-center mb-3">
                      <item.icon className="text-2xl text-steel-blue" size={32} />
                    </div>
                    <h4 className="font-semibold text-sm">{item.name}</h4>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Industry Affiliations Section */}
          <div className="text-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-8">Industry Affiliations</h3>
            <p className="text-lg text-gray-600 mb-8">Certified and affiliated with leading industry organizations</p>
            <div className="space-y-6">
              {affiliations.map((item, index) => (
                <Card key={index} className="bg-gray-50 hover:shadow-lg transition-shadow border-0">
                  <CardContent className="p-8">
                    <div className="h-20 bg-steel-blue/10 rounded-lg flex items-center justify-center mb-4">
                      <item.icon className="text-3xl text-steel-blue" size={48} />
                    </div>
                    <h4 className="font-bold text-lg mb-2">{item.name}</h4>
                    <p className="text-gray-600">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
