'use client';

import { useState } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { 
  Settings, 
  Layers, 
  Palette, 
  Type, 
  Move, 
  RotateCw,
  Eye,
  Lock
} from 'lucide-react';

export function EditorPropertiesPanel() {
  const [activeTab, setActiveTab] = useState('properties');

  return (
    <div className="w-72 border-l border-border/40 bg-background flex flex-col">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <div className="p-4 border-b border-border/40">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="properties">
              <Settings className="h-4 w-4 mr-2" />
              Properties
            </TabsTrigger>
            <TabsTrigger value="layers">
              <Layers className="h-4 w-4 mr-2" />
              Layers
            </TabsTrigger>
          </TabsList>
        </div>

        <ScrollArea className="flex-1 custom-scrollbar">
          <div className="p-4">
            <TabsContent value="properties" className="mt-0 space-y-4">
              {/* No Selection State */}
              <Card>
                <CardContent className="p-6 text-center">
                  <Settings className="h-12 w-12 mx-auto mb-3 text-muted-foreground" />
                  <h4 className="font-medium mb-2">No Selection</h4>
                  <p className="text-sm text-muted-foreground">
                    Select an element to see its properties
                  </p>
                </CardContent>
              </Card>

              {/* Transform Properties (shown when element is selected) */}
              <Card className="opacity-50">
                <CardHeader>
                  <CardTitle className="text-sm flex items-center">
                    <Move className="h-4 w-4 mr-2" />
                    Transform
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label htmlFor="x" className="text-xs">X</Label>
                      <Input id="x" defaultValue="0" className="h-8" disabled />
                    </div>
                    <div>
                      <Label htmlFor="y" className="text-xs">Y</Label>
                      <Input id="y" defaultValue="0" className="h-8" disabled />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label htmlFor="width" className="text-xs">Width</Label>
                      <Input id="width" defaultValue="100" className="h-8" disabled />
                    </div>
                    <div>
                      <Label htmlFor="height" className="text-xs">Height</Label>
                      <Input id="height" defaultValue="100" className="h-8" disabled />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="rotation" className="text-xs flex items-center">
                      <RotateCw className="h-3 w-3 mr-1" />
                      Rotation
                    </Label>
                    <div className="flex items-center space-x-2 mt-1">
                      <Slider defaultValue={[0]} max={360} step={1} className="flex-1" disabled />
                      <Input className="w-16 h-8" defaultValue="0°" disabled />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Fill & Stroke */}
              <Card className="opacity-50">
                <CardHeader>
                  <CardTitle className="text-sm flex items-center">
                    <Palette className="h-4 w-4 mr-2" />
                    Appearance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-xs">Fill</Label>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="w-8 h-8 rounded border border-border bg-primary" />
                      <Input defaultValue="#8B5CF6" className="h-8" disabled />
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs">Stroke</Label>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="w-8 h-8 rounded border border-border bg-transparent" />
                      <Input defaultValue="none" className="h-8" disabled />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="opacity" className="text-xs">Opacity</Label>
                    <div className="flex items-center space-x-2 mt-1">
                      <Slider defaultValue={[100]} max={100} step={1} className="flex-1" disabled />
                      <Input className="w-16 h-8" defaultValue="100%" disabled />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Typography (for text elements) */}
              <Card className="opacity-50">
                <CardHeader>
                  <CardTitle className="text-sm flex items-center">
                    <Type className="h-4 w-4 mr-2" />
                    Typography
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-xs">Font Family</Label>
                    <Input defaultValue="Inter" className="h-8 mt-1" disabled />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label className="text-xs">Size</Label>
                      <Input defaultValue="16px" className="h-8 mt-1" disabled />
                    </div>
                    <div>
                      <Label className="text-xs">Weight</Label>
                      <Input defaultValue="400" className="h-8 mt-1" disabled />
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs">Color</Label>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="w-8 h-8 rounded border border-border bg-foreground" />
                      <Input defaultValue="#000000" className="h-8" disabled />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="layers" className="mt-0 space-y-4">
              {/* Layers Panel */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Layers</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {/* Empty state */}
                  <div className="text-center py-8">
                    <Layers className="h-12 w-12 mx-auto mb-3 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      No layers yet. Create an element to see it here.
                    </p>
                  </div>

                  {/* Layer items (shown when elements exist) */}
                  <div className="space-y-1 opacity-50">
                    {['Background', 'Rectangle 1', 'Text Layer'].map((layer, index) => (
                      <div 
                        key={index} 
                        className="flex items-center space-x-2 p-2 rounded hover:bg-accent cursor-pointer"
                      >
                        <Eye className="h-4 w-4 text-muted-foreground" />
                        <Lock className="h-4 w-4 text-transparent" />
                        <span className="text-sm flex-1">{layer}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </div>
        </ScrollArea>
      </Tabs>
    </div>
  );
}