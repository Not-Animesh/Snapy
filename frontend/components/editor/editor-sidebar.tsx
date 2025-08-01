'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { MousePointer2, Square, Circle, Triangle, Type, Image, Sparkles, Palette, Shapes, FileImage, BookTemplate as Template } from 'lucide-react';

const tools = [
  { icon: MousePointer2, name: 'Select', active: true },
  { icon: Square, name: 'Rectangle', active: false },
  { icon: Circle, name: 'Circle', active: false },
  { icon: Triangle, name: 'Triangle', active: false },
  { icon: Type, name: 'Text', active: false },
  { icon: Image, name: 'Image', active: false },
];

const shapes = [
  { name: 'Rectangle', icon: Square },
  { name: 'Circle', icon: Circle },
  { name: 'Triangle', icon: Triangle },
  { name: 'Star', icon: Sparkles },
];

const mockImages = [
  { id: 1, name: 'Image 1', url: '/api/placeholder/100/100' },
  { id: 2, name: 'Image 2', url: '/api/placeholder/100/100' },
  { id: 3, name: 'Image 3', url: '/api/placeholder/100/100' },
  { id: 4, name: 'Image 4', url: '/api/placeholder/100/100' },
];

export function EditorSidebar() {
  const [activeTab, setActiveTab] = useState('tools');

  return (
    <div className="w-72 border-r border-border/40 bg-background flex flex-col">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <div className="p-4 border-b border-border/40">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="tools" className="text-xs">
              <Shapes className="h-4 w-4" />
            </TabsTrigger>
            <TabsTrigger value="assets" className="text-xs">
              <FileImage className="h-4 w-4" />
            </TabsTrigger>
            <TabsTrigger value="ai" className="text-xs">
              <Sparkles className="h-4 w-4" />
            </TabsTrigger>
            <TabsTrigger value="templates" className="text-xs">
              <Template className="h-4 w-4" />
            </TabsTrigger>
          </TabsList>
        </div>

        <ScrollArea className="flex-1 custom-scrollbar">
          <div className="p-4">
            <TabsContent value="tools" className="mt-0 space-y-6">
              {/* Tools */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium">Tools</h3>
                <div className="grid grid-cols-2 gap-2">
                  {tools.map((tool, index) => (
                    <Button
                      key={index}
                      variant={tool.active ? "default" : "outline"}
                      className="h-12 flex flex-col space-y-1"
                      size="sm"
                    >
                      <tool.icon className="h-4 w-4" />
                      <span className="text-xs">{tool.name}</span>
                    </Button>
                  ))}
                </div>
              </div>

              {/* Shapes */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium">Shapes</h3>
                <div className="grid grid-cols-2 gap-2">
                  {shapes.map((shape, index) => (
                    <Card 
                      key={index} 
                      className="cursor-pointer hover:bg-accent transition-colors"
                    >
                      <CardContent className="p-3 flex flex-col items-center space-y-2">
                        <shape.icon className="h-6 w-6 text-primary" />
                        <span className="text-xs">{shape.name}</span>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium">Colors</h3>
                <div className="grid grid-cols-6 gap-2">
                  {['#8B5CF6', '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#6B7280'].map((color, index) => (
                    <button
                      key={index}
                      className="w-8 h-8 rounded-lg border-2 border-border hover:scale-110 transition-transform"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="assets" className="mt-0 space-y-6">
              {/* Upload */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium">Upload</h3>
                <Card className="border-dashed border-2 cursor-pointer hover:bg-accent/50 transition-colors">
                  <CardContent className="p-6 text-center">
                    <Image className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Drag images here or click to browse
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Images */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium">Recent Images</h3>
                <div className="grid grid-cols-2 gap-2">
                  {mockImages.map((image) => (
                    <Card 
                      key={image.id} 
                      className="cursor-pointer hover:bg-accent transition-colors aspect-square"
                    >
                      <CardContent className="p-2 h-full">
                        <div className="w-full h-full bg-gradient-to-br from-primary/10 to-blue-500/10 rounded flex items-center justify-center">
                          <Image className="h-6 w-6 text-primary" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="ai" className="mt-0 space-y-6">
              {/* AI Generation */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium">AI Generator</h3>
                <Card>
                  <CardContent className="p-4 space-y-4">
                    <div className="text-center">
                      <Sparkles className="h-12 w-12 mx-auto mb-3 text-primary" />
                      <h4 className="font-medium mb-2">Generate with AI</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        Describe what you want to create and AI will generate it for you.
                      </p>
                    </div>
                    <Button className="w-full">
                      Start Generating
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Generated Assets */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium">Generated Assets</h3>
                <div className="text-center py-8">
                  <p className="text-sm text-muted-foreground">
                    No AI generated assets yet.
                  </p>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="templates" className="mt-0 space-y-6">
              {/* Templates */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium">Templates</h3>
                <div className="grid grid-cols-1 gap-3">
                  {['Business Card', 'Logo', 'Banner', 'Poster'].map((template, index) => (
                    <Card 
                      key={index} 
                      className="cursor-pointer hover:bg-accent transition-colors"
                    >
                      <CardContent className="p-3">
                        <div className="aspect-[3/2] bg-gradient-to-br from-primary/10 to-blue-500/10 rounded mb-2 flex items-center justify-center">
                          <Template className="h-6 w-6 text-primary" />
                        </div>
                        <p className="text-sm font-medium">{template}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </div>
        </ScrollArea>
      </Tabs>
    </div>
  );
}