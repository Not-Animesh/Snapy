'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Upload, Download, Heart, MessageCircle, Repeat2, Share } from 'lucide-react';
import Link from 'next/link';

const backgroundPatterns = [
  { name: 'Solid Color', value: 'solid' },
  { name: 'Gradient Blue', value: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { name: 'Gradient Pink', value: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
  { name: 'Gradient Green', value: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
  { name: 'Twitter Blue', value: 'linear-gradient(135deg, #1da1f2 0%, #0d8bd9 100%)' },
];

export default function TweetGenerator() {
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [username, setUsername] = useState('John Doe');
  const [handle, setHandle] = useState('@johndoe');
  const [tweetText, setTweetText] = useState('This is an amazing tweet created with Snapify! 🚀 #design #twitter');
  const [backgroundColor, setBackgroundColor] = useState('#1da1f2');
  const [backgroundType, setBackgroundType] = useState('solid');
  const [selectedPattern, setSelectedPattern] = useState(backgroundPatterns[0].value);
  const [fontSize, setFontSize] = useState([16]);
  const [cardSize, setCardSize] = useState([100]);
  const [borderRadius, setBorderRadius] = useState([16]);
  const [shadowIntensity, setShadowIntensity] = useState([20]);
  const [tiltAngle, setTiltAngle] = useState([0]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const tweetRef = useRef<HTMLDivElement>(null);

  const handleProfileImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleExport = () => {
    // This is a simplified export - in a real app you'd use html2canvas
    if (tweetRef.current) {
      const link = document.createElement('a');
      link.download = 'tweet-image.png';
      // In a real implementation, you'd convert the tweet card to canvas/image
      console.log('Exporting tweet...');
    }
  };

  const canvasStyle = {
    background: backgroundType === 'solid' ? backgroundColor : selectedPattern,
    minHeight: '100vh',
    padding: '2rem',
  };

  const tweetCardStyle = {
    transform: `rotate(${tiltAngle[0]}deg) scale(${cardSize[0] / 100})`,
    borderRadius: `${borderRadius[0]}px`,
    boxShadow: `0 ${shadowIntensity[0]}px ${shadowIntensity[0] * 2}px rgba(0, 0, 0, 0.3)`,
    fontSize: `${fontSize[0]}px`,
    maxWidth: '600px',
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
            <h1 className="text-xl font-semibold">Tweet-to-Image Generator</h1>
          </div>
          <Button onClick={handleExport}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </header>

      <div className="flex h-[calc(100vh-4rem)]">
        {/* Sidebar */}
        <div className="w-80 border-r border-border/40 bg-background p-6 overflow-y-auto">
          <div className="space-y-6">
            {/* Tweet Content */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Tweet Content</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Profile Image</Label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleProfileImageUpload}
                    className="hidden"
                  />
                  <Button
                    onClick={() => fileInputRef.current?.click()}
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Profile Image
                  </Button>
                </div>

                <div className="space-y-2">
                  <Label>Username</Label>
                  <Input
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="John Doe"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Handle</Label>
                  <Input
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    placeholder="@johndoe"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Tweet Text</Label>
                  <Textarea
                    value={tweetText}
                    onChange={(e) => setTweetText(e.target.value)}
                    placeholder="What's happening?"
                    rows={4}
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
                      <SelectItem value="pattern">Pattern</SelectItem>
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
                        placeholder="#1da1f2"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Label>Pattern</Label>
                    <div className="grid grid-cols-1 gap-2">
                      {backgroundPatterns.slice(1).map((pattern) => (
                        <button
                          key={pattern.name}
                          onClick={() => setSelectedPattern(pattern.value)}
                          className={`p-3 rounded-lg border-2 transition-colors ${
                            selectedPattern === pattern.value
                              ? 'border-primary'
                              : 'border-border hover:border-border/60'
                          }`}
                          style={{ background: pattern.value }}
                        >
                          <span className="text-white text-sm font-medium drop-shadow">
                            {pattern.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Typography Control */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Typography</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Font Size: {fontSize[0]}px</Label>
                  <Slider
                    value={fontSize}
                    onValueChange={setFontSize}
                    max={24}
                    min={12}
                    step={1}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Card Styling */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Card Styling</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Size: {cardSize[0]}%</Label>
                  <Slider
                    value={cardSize}
                    onValueChange={setCardSize}
                    max={150}
                    min={50}
                    step={5}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Border Radius: {borderRadius[0]}px</Label>
                  <Slider
                    value={borderRadius}
                    onValueChange={setBorderRadius}
                    max={30}
                    min={0}
                    step={2}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Shadow: {shadowIntensity[0]}px</Label>
                  <Slider
                    value={shadowIntensity}
                    onValueChange={setShadowIntensity}
                    max={50}
                    min={0}
                    step={2}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Tilt: {tiltAngle[0]}°</Label>
                  <Slider
                    value={tiltAngle}
                    onValueChange={setTiltAngle}
                    max={15}
                    min={-15}
                    step={1}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="flex-1" style={canvasStyle}>
          <div className="h-full flex items-center justify-center">
            <div
              ref={tweetRef}
              className="bg-white p-6 hover:scale-105 transition-transform cursor-pointer"
              style={tweetCardStyle}
            >
              {/* Tweet Header */}
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold">
                      {username.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>
                <div>
                  <div className="font-bold text-gray-900">{username}</div>
                  <div className="text-gray-500 text-sm">{handle}</div>
                </div>
              </div>

              {/* Tweet Content */}
              <div className="mb-4 text-gray-900 leading-relaxed">
                {tweetText}
              </div>

              {/* Tweet Footer */}
              <div className="flex items-center justify-between text-gray-500 text-sm">
                <div className="flex items-center space-x-1">
                  <MessageCircle className="w-4 h-4" />
                  <span>12</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Repeat2 className="w-4 h-4" />
                  <span>34</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Heart className="w-4 h-4" />
                  <span>156</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Share className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}