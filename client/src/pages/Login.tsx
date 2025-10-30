import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import { QrCodeIcon, AlertCircle, CheckCircle, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface RegistrationResult {
  type: "success" | "error" | "info";
  title: string;
  message: string;
  employeeName?: string;
  eventName?: string;
  scannerCode?: string;
}

export default function Login() {
  const [, navigate] = useLocation();
  const [qrCodeData, setQrCodeData] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [registrationResult, setRegistrationResult] =
    useState<RegistrationResult | null>(null);
  const [deviceId, setDeviceId] = useState("Loading...");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Generate a device ID
    const id = `DEVICE-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    setDeviceId(id);
  }, []);

  const handleQRCodeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQrCodeData(e.target.value);
  };

  const handleRegister = async () => {
    if (!qrCodeData.trim()) {
      setRegistrationResult({
        type: "error",
        title: "Missing QR Code",
        message: "Please enter or scan a QR code to register",
      });
      return;
    }

    setIsLoading(true);
    setRegistrationResult(null);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setRegistrationResult({
        type: "success",
        title: "Registration Successful",
        message: "Device registered successfully. You can now proceed to scanning.",
        employeeName: "Scanner Device",
        eventName: "Event 2024",
        scannerCode: qrCodeData,
      });

      // Auto-navigate after success
      setTimeout(() => {
        navigate("/scan");
      }, 2000);
    } catch (error) {
      setRegistrationResult({
        type: "error",
        title: "Registration Failed",
        message: "Failed to register device. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        // Extract text from image (simplified)
        setQrCodeData(result.substring(0, 50));
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="bg-gradient-primary text-white p-6 rounded-b-2xl shadow-lg">
        <h1 className="text-3xl font-bold mb-2">Device Registration</h1>
        <p className="text-white text-opacity-90">Register your scanning device</p>
      </div>

      {/* Content */}
      <div className="flex-1 px-5 py-6 flex flex-col">
        {/* Device Status */}
        <div className="status-container mb-6 p-4 rounded-lg bg-blue-50 border border-blue-200">
          <p className="text-sm text-gray-600">Device ID:</p>
          <p className="font-mono font-bold text-primary">{deviceId}</p>
        </div>

        {/* Registration Result Display */}
        {registrationResult && (
          <div
            className={`mb-6 p-4 rounded-lg flex gap-3 ${
              registrationResult.type === "success"
                ? "status-container-success"
                : registrationResult.type === "error"
                  ? "status-container-error"
                  : "status-container-info"
            }`}
          >
            <div className="flex-shrink-0 pt-0.5">
              {registrationResult.type === "success" && (
                <CheckCircle className="w-5 h-5 text-green-600" />
              )}
              {registrationResult.type === "error" && (
                <AlertCircle className="w-5 h-5 text-red-600" />
              )}
              {registrationResult.type === "info" && (
                <Info className="w-5 h-5 text-blue-600" />
              )}
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-1">
                {registrationResult.title}
              </h3>
              <p className="text-sm text-gray-700">{registrationResult.message}</p>
              {registrationResult.employeeName && (
                <div className="mt-2 text-sm">
                  <p>
                    <span className="font-semibold">Employee:</span>{" "}
                    {registrationResult.employeeName}
                  </p>
                  <p>
                    <span className="font-semibold">Event:</span>{" "}
                    {registrationResult.eventName}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* QR Code Input Section */}
        <div className="flex-1 flex flex-col gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              QR Code Data
            </label>
            <Input
              type="text"
              placeholder="Scan or paste QR code data here"
              value={qrCodeData}
              onChange={handleQRCodeInput}
              className="w-full"
              disabled={isLoading}
            />
          </div>

          {/* Camera/Upload Option */}
          <div className="flex gap-2">
            <Button
              onClick={() => fileInputRef.current?.click()}
              variant="outline"
              className="flex-1"
              disabled={isLoading}
            >
              <QrCodeIcon className="w-4 h-4 mr-2" />
              Upload Image
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>

          {/* Info Text */}
          <p className="text-xs text-gray-500 text-center">
            Scan a QR code or paste the registration data to continue
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-6">
          <Button
            onClick={() => navigate("/landing")}
            variant="outline"
            className="flex-1"
            disabled={isLoading}
          >
            Back
          </Button>
          <Button
            onClick={handleRegister}
            className="flex-1 btn-primary"
            disabled={isLoading || !qrCodeData.trim()}
          >
            {isLoading ? "Registering..." : "Register Device"}
          </Button>
        </div>
      </div>
    </div>
  );
}
