import { useLocation } from "wouter";
import { QrCode, Zap, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Landing() {
  const [, navigate] = useLocation();

  const features = [
    {
      icon: QrCode,
      title: "QR Code Scanning",
      description: "Lightning-fast QR code recognition for smooth event flow",
    },
    {
      icon: Zap,
      title: "Real-time Analytics",
      description: "Live tracking and instant data synchronization",
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Enterprise-grade security with offline capability",
    },
  ];

  return (
    <div className="min-h-screen gradient-primary relative overflow-hidden flex flex-col">
      {/* Decorative circles */}
      <div className="decorative-circle decorative-circle-1" />
      <div className="decorative-circle decorative-circle-2" />
      <div className="decorative-circle decorative-circle-3" />

      {/* Content */}
      <div className="relative z-10 flex flex-col flex-1 px-5 pt-8 pb-6">
        {/* Hero Section */}
        <div className="flex flex-col items-center mb-8 py-4">
          {/* Logo */}
          <div className="logo-glow w-24 h-24 mb-6">
            <div className="w-20 h-20 bg-white rounded-xl flex items-center justify-center">
              <span className="text-3xl font-bold text-primary">NC</span>
            </div>
          </div>

          {/* Title and Subtitle */}
          <h1 className="heading-large text-white text-center mb-3">
            NoventCapture
          </h1>
          <p className="text-white text-center text-lg opacity-90 max-w-sm leading-relaxed">
            Professional event scanning solution for seamless attendee management
          </p>
        </div>

        {/* Features Section */}
        <div className="flex-1 mb-6">
          <h2 className="heading-small text-white text-center mb-4">
            Key Features
          </h2>

          <div className="space-y-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="feature-card p-4 flex items-start gap-4"
                >
                  <div className="feature-card-icon text-white flex-shrink-0">
                    <Icon size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-bold mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-white text-sm opacity-80">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Section */}
        <div className="flex flex-col gap-3">
          <Button
            onClick={() => navigate("/login")}
            className="w-full btn-primary bg-white text-primary hover:bg-gray-100 font-bold py-3 rounded-lg shadow-lg"
          >
            Get Started
          </Button>
          <Button
            onClick={() => navigate("/scan")}
            variant="outline"
            className="w-full btn-outline border-white text-white hover:bg-white hover:bg-opacity-10 font-bold py-3 rounded-lg"
          >
            Go to Scan
          </Button>
        </div>
      </div>
    </div>
  );
}
