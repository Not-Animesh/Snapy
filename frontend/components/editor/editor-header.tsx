'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { 
  Zap, 
  Save, 
  Undo, 
  Redo, 
  Download, 
  Share, 
  ArrowLeft,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

export function EditorHeader() {
  return (
    <header className="h-14 border-b border-border/40 glass flex items-center px-4">
      <div className="flex items-center space-x-4">
        {/* Back to Dashboard */}
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Dashboard
          </Link>
        </Button>

        <Separator orientation="vertical" className="h-6" />

        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 font-bold">
          <div className="flex h-6 w-6 items-center justify-center rounded bg-primary">
            <Zap className="h-3 w-3 text-primary-foreground" />
          </div>
          <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            Snapify
          </span>
        </Link>

        <Separator orientation="vertical" className="h-6" />

        {/* Project Name */}
        <Input 
          defaultValue="Untitled Project" 
          className="h-8 w-48 bg-transparent border-none focus:bg-background focus:border-border"
        />
      </div>

      <div className="flex-1" />

      <div className="flex items-center space-x-2">
        {/* History Controls */}
        <div className="flex items-center space-x-1">
          <Button variant="ghost" size="sm" disabled>
            <Undo className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" disabled>
            <Redo className="h-4 w-4" />
          </Button>
        </div>

        <Separator orientation="vertical" className="h-6" />

        {/* Zoom Controls */}
        <div className="flex items-center space-x-1">
          <Button variant="ghost" size="sm">
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="text-sm font-medium px-2">100%</span>
          <Button variant="ghost" size="sm">
            <ZoomIn className="h-4 w-4" />
          </Button>
        </div>

        <Separator orientation="vertical" className="h-6" />

        {/* Actions */}
        <Button variant="ghost" size="sm">
          <Save className="h-4 w-4 mr-2" />
          Save
        </Button>

        <Button variant="ghost" size="sm">
          <Share className="h-4 w-4 mr-2" />
          Share
        </Button>

        <Button size="sm">
          <Download className="h-4 w-4 mr-2" />
          Export
        </Button>

        <Separator orientation="vertical" className="h-6" />

        <ThemeToggle />
      </div>
    </header>
  );
}