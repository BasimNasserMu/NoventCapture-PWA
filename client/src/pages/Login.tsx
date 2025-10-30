import { useState } from "react";
import { useLocation } from "wouter";
import { AlertCircle, CheckCircle, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import QRScanner from "@/components/QRScanner";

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
  const [deviceId, setDeviceId] = useState("DEVICE-" + Math.random().toString(36).substr(2, 9).toUpperCase());
  const [showScanner, setShowScanner] = useState(true);

  const handleQRCodeScanned = async (data: string) => {
    setQrCodeData(data);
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
        scannerCode: data,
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

  const handleScannerError = (error: string) => {
    setRegistrationResult({
      type: "error",
      title: "Camera Error",
      message: error,
    });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="bg-gradient-primary text-white p-6 rounded-b-2xl shadow-lg">
        <h1 className="text-3xl font-bold mb-2">Device Registration</h1>
        <p className="text-white text-opacity-90">Scan QR code to register your device</p>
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

        {/* QR Scanner */}
        {showScanner && !registrationResult && (
          <div className="flex-1 flex flex-col gap-4 mb-4">
            <QRScanner
              onScan={handleQRCodeScanned}
              onError={handleScannerError}
              isActive={!isLoading}
              title="Scan Device Registration QR Code"
              description="Point your camera at the QR code to register"
            />
          </div>
        )}

        {/* Action Buttons */}
        {!registrationResult && (
          <div className="flex gap-3">
            <Button
              onClick={() => navigate("/landing")}
              variant="outline"
              className="flex-1"
              disabled={isLoading}
            >
              Back
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
