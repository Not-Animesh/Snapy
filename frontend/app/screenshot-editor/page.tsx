'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Upload, Download } from 'lucide-react';
import Link from 'next/link';

const gradientTemplates = [
  { name: 'Ocean Blue', value: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { name: 'Sunset', value: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
  { name: 'Forest', value: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
  { name: 'Purple Rain', value: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)' },
  { name: 'Fire', value: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)' },
];

export default function ScreenshotEditor() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [padding, setPadding] = useState([40]);
  const [backgroundColor, setBackgroundColor] = useState('#8B5CF6');
  const [backgroundType, setBackgroundType] = useState('solid');
  const [selectedGradient, setSelectedGradient] = useState(gradientTemplates[0].value);
  const [borderRadius, setBorderRadius] = useState([12]);
  const [shadowIntensity, setShadowIntensity] = useState([20]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleExport = () => {
    if (!canvasRef.current) return;
    
    // Create a temporary canvas for export
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = 800;
    canvas.height = 600;

    // This is a simplified export - in a real app you'd use html2canvas or similar
    const link = document.createElement('a');
    link.download = 'screenshot-edited.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  const canvasStyle = {
    padding: `${padding[0]}px`,
    background: backgroundType === 'solid' ? backgroundColor : selectedGradient,
  };

  const imageStyle = {
    borderRadius: `${borderRadius[0]}px`,
    boxShadow: `0 ${shadowIntensity[0]}px ${shadowIntensity[0] * 2}px rgba(0, 0, 0, 0.3)`,
    transition: 'transform 0.3s ease',
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Link>
            </Button>
            <h1 className="text-xl font-semibold">Screenshot Editor</h1>
          </div>
          <Button onClick={handleExport} disabled={!uploadedImage}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </header>

      <div className="flex h-[calc(100vh-4rem)]">
        {/* Sidebar */}
        <div className="w-80 border-r border-border/40 bg-background p-6 overflow-y-auto">
          <div className="space-y-6">
            {/* Upload Section */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Upload Image</CardTitle>
              </CardHeader>
              <CardContent>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <Button
                  onClick={() => fileInputRef.current?.click()}
                  variant="outline"
                  className="w-full"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Choose Image
                </Button>
              </CardContent>
            </Card>

            {/* Padding Control */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Padding</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Amount: {padding[0]}px</Label>
                  <Slider
                    value={padding}
                    onValueChange={setPadding}
                    max={100}
                    min={0}
                    step={5}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Background Control */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Background</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Type</Label>
                  <Select value={backgroundType} onValueChange={setBackgroundType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="solid">Solid Color</SelectItem>
                      <SelectItem value="gradient">Gradient</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {backgroundType === 'solid' ? (
                  <div className="space-y-2">
                    <Label>Color</Label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={backgroundColor}
                        onChange={(e) => setBackgroundColor(e.target.value)}
                        className="w-12 h-8 rounded border border-border"
                      />
                      <Input
                        value={backgroundColor}
                        onChange={(e) => setBackgroundColor(e.target.value)}
                        placeholder="#8B5CF6"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Label>Gradient Template</Label>
                    <div className="grid grid-cols-1 gap-2">
                      {gradientTemplates.map((template) => (
                        <button
                          key={template.name}
                          onClick={() => setSelectedGradient(template.value)}
                          className={`p-3 rounded-lg border-2 transition-colors ${
                            selectedGradient === template.value
                              ? 'border-primary'
                              : 'border-border hover:border-border/60'
                          }`}
                          style={{ background: template.value }}
                        >
                          <span className="text-white text-sm font-medium drop-shadow">
                            {template.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Border Radius Control */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Border Radius</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Roundness: {borderRadius[0]}px</Label>
                  <Slider
                    value={borderRadius}
                    onValueChange={setBorderRadius}
                    max={50}
                    min={0}
                    step={2}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Shadow Control */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Shadow</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Intensity: {shadowIntensity[0]}px</Label>
                  <Slider
                    value={shadowIntensity}
                    onValueChange={setShadowIntensity}
                    max={50}
                    min={0}
                    step={2}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="flex-1 p-8 bg-muted/20">
          <div className="h-full flex items-center justify-center">
            {uploadedImage ? (
              <div
                ref={canvasRef}
                className="max-w-4xl max-h-full"
                style={canvasStyle}
              >
                <img
                  src={uploadedImage}
                  alt="Uploaded screenshot"
                  className="max-w-full max-h-full object-contain hover:scale-105 cursor-pointer"
                  style={imageStyle}
                />
              </div>
            ) : (
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                  <Upload className="h-12 w-12 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-medium mb-2">No Image Uploaded</h3>
                <p className="text-muted-foreground mb-4">
                  Upload an image to start editing
                </p>
                <Button onClick={() => fileInputRef.current?.click()}>
                  <Upload className="h-4 w-4 mr-2" />
                  Choose Image
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}