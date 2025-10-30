import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import {
  QrCodeIcon,
  AlertCircle,
  CheckCircle,
  Info,
  MapPin,
  LogOut,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ScanResult {
  type: "success" | "error" | "info";
  title: string;
  message: string;
  attendeeName?: string;
  eventName?: string;
  timestamp?: string;
}

interface SessionInfo {
  isLoggedIn: boolean;
  eventName: string;
  timeRemaining: string;
  loginTime: string;
  autoLogoutTime: string;
}

export default function Scan() {
  const [, navigate] = useLocation();
  const [location, setLocation] = useState("Main Gate");
  const [isEditing, setIsEditing] = useState(false);
  const [scanDirection, setScanDirection] = useState<"Entry" | "Exit">("Entry");
  const [badgeData, setBadgeData] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [autoScan, setAutoScan] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [sessionInfo, setSessionInfo] = useState<SessionInfo>({
    isLoggedIn: true,
    eventName: "Event 2024",
    timeRemaining: "5:45:30",
    loginTime: "10:30 AM",
    autoLogoutTime: "4:15 PM",
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-hide success notifications
  useEffect(() => {
    if (scanResult && scanResult.type === "success") {
      const timeoutId = setTimeout(() => {
        setScanResult(null);
      }, 4000);
      return () => clearTimeout(timeoutId);
    }
  }, [scanResult]);

  const handleBadgeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBadgeData(e.target.value);
  };

  const handleScan = async () => {
    if (!badgeData.trim()) {
      setScanResult({
        type: "error",
        title: "Missing Badge Data",
        message: "Please scan or enter badge data",
      });
      return;
    }

    setIsScanning(true);
    setScanResult(null);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setScanResult({
        type: "success",
        title: `${scanDirection} Recorded`,
        message: `Badge scanned successfully at ${location}`,
        attendeeName: "John Doe",
        eventName: sessionInfo.eventName,
        timestamp: new Date().toLocaleTimeString(),
      });

      // Clear input after successful scan
      setBadgeData("");

      // Auto-scan next if enabled
      if (autoScan) {
        setTimeout(() => {
          // Ready for next scan
        }, 1500);
      }
    } catch (error) {
      setScanResult({
        type: "error",
        title: "Scan Failed",
        message: "Failed to process badge. Please try again.",
      });
    } finally {
      setIsScanning(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setBadgeData(result.substring(0, 50));
      };
      reader.readAsText(file);
    }
  };

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="bg-gradient-primary text-white p-4 rounded-b-2xl shadow-lg">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-2xl font-bold">Badge Scanning</h1>
          <Button
            onClick={() => navigate("/settings")}
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white hover:bg-opacity-20"
          >
            <Settings className="w-5 h-5" />
          </Button>
        </div>
        <p className="text-white text-opacity-90 text-sm">
          {sessionInfo.eventName}
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 py-6 flex flex-col overflow-y-auto">
        {/* Session Info */}
        <div className="status-container mb-4 p-3 rounded-lg bg-blue-50 border border-blue-200">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <p className="text-gray-600">Login Time</p>
              <p className="font-bold text-primary">{sessionInfo.loginTime}</p>
            </div>
            <div>
              <p className="text-gray-600">Auto-Logout</p>
              <p className="font-bold text-primary">
                {sessionInfo.autoLogoutTime}
              </p>
            </div>
            <div className="col-span-2">
              <p className="text-gray-600">Time Remaining</p>
              <p className="font-bold text-accent">{sessionInfo.timeRemaining}</p>
            </div>
          </div>
        </div>

        {/* Scan Result Display */}
        {scanResult && (
          <div
            className={`mb-4 p-3 rounded-lg flex gap-3 ${
              scanResult.type === "success"
                ? "status-container-success"
                : scanResult.type === "error"
                  ? "status-container-error"
                  : "status-container-info"
            }`}
          >
            <div className="flex-shrink-0 pt-0.5">
              {scanResult.type === "success" && (
                <CheckCircle className="w-5 h-5 text-green-600" />
              )}
              {scanResult.type === "error" && (
                <AlertCircle className="w-5 h-5 text-red-600" />
              )}
              {scanResult.type === "info" && (
                <Info className="w-5 h-5 text-blue-600" />
              )}
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm mb-1">
                {scanResult.title}
              </h3>
              <p className="text-xs text-gray-700">{scanResult.message}</p>
              {scanResult.attendeeName && (
                <div className="mt-2 text-xs">
                  <p>
                    <span className="font-semibold">Attendee:</span>{" "}
                    {scanResult.attendeeName}
                  </p>
                  <p>
                    <span className="font-semibold">Time:</span>{" "}
                    {scanResult.timestamp}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Location Selection */}
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Location
          </label>
          {isEditing ? (
            <Input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              onBlur={() => setIsEditing(false)}
              autoFocus
              className="w-full"
            />
          ) : (
            <div
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-100"
            >
              <MapPin className="w-4 h-4 text-gray-600" />
              <span className="text-gray-700 font-medium">{location}</span>
            </div>
          )}
        </div>

        {/* Scan Direction Selection */}
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Scan Type
          </label>
          <div className="flex gap-2">
            <Button
              onClick={() => setScanDirection("Entry")}
              variant={scanDirection === "Entry" ? "default" : "outline"}
              className={`flex-1 ${
                scanDirection === "Entry" ? "btn-primary" : ""
              }`}
            >
              Entry
            </Button>
            <Button
              onClick={() => setScanDirection("Exit")}
              variant={scanDirection === "Exit" ? "default" : "outline"}
              className={`flex-1 ${
                scanDirection === "Exit" ? "btn-warning" : ""
              }`}
            >
              Exit
            </Button>
          </div>
        </div>

        {/* Badge Input Section */}
        <div className="flex-1 flex flex-col gap-3 mb-4">
          <label className="block text-sm font-semibold text-gray-700">
            Badge Data
          </label>
          <Input
            type="text"
            placeholder="Scan badge here"
            value={badgeData}
            onChange={handleBadgeInput}
            onKeyPress={(e) => e.key === "Enter" && handleScan()}
            className="w-full"
            disabled={isScanning}
            autoFocus
          />

          {/* Upload Option */}
          <Button
            onClick={() => fileInputRef.current?.click()}
            variant="outline"
            disabled={isScanning}
          >
            <QrCodeIcon className="w-4 h-4 mr-2" />
            Upload Badge Image
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />

          {/* Auto-Scan Toggle */}
          <label className="flex items-center gap-2 p-2 cursor-pointer">
            <input
              type="checkbox"
              checked={autoScan}
              onChange={(e) => setAutoScan(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-sm text-gray-700">Auto-scan next badge</span>
          </label>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button
            onClick={handleScan}
            className="flex-1 btn-primary"
            disabled={isScanning || !badgeData.trim()}
          >
            {isScanning ? "Scanning..." : "Scan Badge"}
          </Button>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="flex-1"
            disabled={isScanning}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}
