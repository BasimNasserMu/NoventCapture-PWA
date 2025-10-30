import { useState } from "react";
import { useLocation } from "wouter";
import {
  ArrowLeft,
  Volume2,
  Vibrate,
  Moon,
  Globe,
  Info,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Settings() {
  const [, navigate] = useLocation();
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("en");

  const handleLogout = () => {
    navigate("/login");
  };

  const SettingItem = ({
    icon: Icon,
    label,
    description,
    children,
  }: {
    icon: React.ReactNode;
    label: string;
    description?: string;
    children: React.ReactNode;
  }) => (
    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 mb-3">
      <div className="flex items-start gap-3 flex-1">
        <div className="text-primary mt-1">{Icon}</div>
        <div>
          <h3 className="font-semibold text-gray-900">{label}</h3>
          {description && (
            <p className="text-xs text-gray-600 mt-0.5">{description}</p>
          )}
        </div>
      </div>
      <div>{children}</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="bg-gradient-primary text-white p-4 rounded-b-2xl shadow-lg">
        <div className="flex items-center gap-3 mb-2">
          <Button
            onClick={() => navigate("/scan")}
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white hover:bg-opacity-20"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-2xl font-bold">Settings</h1>
        </div>
        <p className="text-white text-opacity-90 text-sm ml-12">
          Configure your scanning preferences
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 py-6 flex flex-col overflow-y-auto">
        {/* General Settings Section */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-3">General</h2>

          <SettingItem
            icon={<Volume2 className="w-5 h-5" />}
            label="Sound"
            description="Enable beep sound on successful scan"
          >
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={soundEnabled}
                onChange={(e) => setSoundEnabled(e.target.checked)}
                className="w-5 h-5 rounded"
              />
            </label>
          </SettingItem>

          <SettingItem
            icon={<Vibrate className="w-5 h-5" />}
            label="Vibration"
            description="Enable haptic feedback on scan"
          >
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={vibrationEnabled}
                onChange={(e) => setVibrationEnabled(e.target.checked)}
                className="w-5 h-5 rounded"
              />
            </label>
          </SettingItem>
        </div>

        {/* Display Settings Section */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-3">Display</h2>

          <SettingItem
            icon={<Moon className="w-5 h-5" />}
            label="Dark Mode"
            description="Use dark theme for reduced eye strain"
          >
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={darkMode}
                onChange={(e) => setDarkMode(e.target.checked)}
                className="w-5 h-5 rounded"
              />
            </label>
          </SettingItem>

          <SettingItem
            icon={<Globe className="w-5 h-5" />}
            label="Language"
            description="Choose your preferred language"
          >
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="px-3 py-1 rounded border border-gray-300 text-sm"
            >
              <option value="en">English</option>
              <option value="ar">العربية</option>
            </select>
          </SettingItem>
        </div>

        {/* About Section */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-3">About</h2>

          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 mb-3">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  NoventCapture PWA
                </h3>
                <p className="text-xs text-gray-600 mb-2">
                  Professional event scanning solution for seamless attendee
                  management
                </p>
                <div className="text-xs text-gray-500 space-y-1">
                  <p>
                    <span className="font-semibold">Version:</span> 1.0.0
                  </p>
                  <p>
                    <span className="font-semibold">Build:</span> 2024.10.30
                  </p>
                  <p>
                    <span className="font-semibold">Device ID:</span> DEVICE-ABC123
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Action Buttons */}
        <div className="flex gap-2 mb-4">
          <Button
            onClick={() => navigate("/scan")}
            variant="outline"
            className="flex-1"
          >
            Back to Scan
          </Button>
          <Button
            onClick={handleLogout}
            className="flex-1 btn-warning"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>

        {/* Footer */}
        <div className="text-center text-xs text-gray-500 py-2">
          <p>© 2024 NoventCapture. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
