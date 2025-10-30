import { useEffect, useRef, useState, useCallback } from "react";
import { Camera, X, AlertCircle } from "lucide-react";
import jsQR from "jsqr";
import { Button } from "@/components/ui/button";

interface QRScannerProps {
  onScan: (data: string) => void;
  onError?: (error: string) => void | undefined;
  isActive?: boolean;
  title?: string;
  description?: string;
}

export default function QRScanner({
  onScan,
  onError,
  isActive = true,
  title = "Scan QR Code",
  description = "Point your camera at a QR code",
}: QRScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastScannedCode, setLastScannedCode] = useState<string>("");
  const [scanCooldown, setScanCooldown] = useState(false);
  const animationFrameRef = useRef<number | undefined>(undefined);

  // Request camera permissions
  useEffect(() => {
    const requestPermissions = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
        });
        setHasPermission(true);
        setIsScanning(true);
        setError(null);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        const errorMsg =
          err instanceof Error ? err.message : "Failed to access camera";
        setHasPermission(false);
        setError(errorMsg);
        if (onError) {
          onError(errorMsg);
        }
      }
    };

    if (isActive) {
      requestPermissions();
    }

    return () => {
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((track) => track.stop());
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isActive, onError]);

  // Scan QR codes from video stream
  const scanQRCode = useCallback(() => {
    if (!videoRef.current || !canvasRef.current || !isScanning) {
      return;
    }

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    // Set canvas size to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Draw video frame to canvas
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Get image data
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

    // Decode QR code
    const code = jsQR(imageData.data, imageData.width, imageData.height);

    if (code && code.data) {
      // Prevent duplicate scans within cooldown period
      if (code.data !== lastScannedCode && !scanCooldown) {
        setLastScannedCode(code.data);
        setScanCooldown(true);

        // Call the onScan callback
        onScan(code.data);

        // Reset cooldown after 2 seconds
        setTimeout(() => {
          setScanCooldown(false);
        }, 2000);
      }
    }

    // Continue scanning
    if (isScanning) {
      animationFrameRef.current = requestAnimationFrame(scanQRCode);
    }
  }, [isScanning, lastScannedCode, scanCooldown, onScan]);

  // Start scanning when video is ready
  useEffect(() => {
    if (videoRef.current && isScanning) {
      videoRef.current.onloadedmetadata = () => {
        animationFrameRef.current = requestAnimationFrame(scanQRCode);
      };
    }
  }, [isScanning, scanQRCode]);

  const handleStop = () => {
    setIsScanning(false);
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
    }
  };

  if (hasPermission === false) {
    return (
      <div className="w-full bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-red-900 mb-1">
              Camera Access Denied
            </h3>
            <p className="text-sm text-red-700 mb-3">
              {error || "Please enable camera access to scan QR codes."}
            </p>
            <Button
              onClick={() => window.location.reload()}
              size="sm"
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Retry
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-3">
      {/* Title and Description */}
      <div className="text-center mb-2">
        <h2 className="text-lg font-bold text-gray-900 flex items-center justify-center gap-2">
          <Camera className="w-5 h-5 text-primary" />
          {title}
        </h2>
        <p className="text-sm text-gray-600 mt-1">{description}</p>
      </div>

      {/* Video Container */}
      <div className="relative w-full bg-black rounded-lg overflow-hidden shadow-lg border-4 border-primary">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="w-full aspect-square object-cover"
        />

        {/* Scanning overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-64 h-64 border-2 border-primary rounded-lg opacity-50" />
          <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 w-48 h-1 bg-primary opacity-30 animate-pulse" />
        </div>

        {/* Scanning indicator */}
        {isScanning && (
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            Scanning...
          </div>
        )}
      </div>

      {/* Hidden canvas for QR processing */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Status messages */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {scanCooldown && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-center">
          <p className="text-sm text-blue-700 font-semibold">
            QR code detected! Ready for next scan in 2 seconds...
          </p>
        </div>
      )}

      {/* Stop button */}
      <Button
        onClick={handleStop}
        variant="outline"
        className="w-full"
        disabled={!isScanning}
      >
        <X className="w-4 h-4 mr-2" />
        Stop Scanning
      </Button>
    </div>
  );
}
