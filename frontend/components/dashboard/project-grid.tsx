'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { 
  Plus, 
  MoreHorizontal, 
  Edit, 
  Copy, 
  Share, 
  Trash2,
  FileText,
  Image,
  Palette
} from 'lucide-react';
import Link from 'next/link';

// Mock project data
const projects = [
  {
    id: 1,
    title: 'Brand Logo Design',
    type: 'Logo',
    lastModified: '2 hours ago',
    thumbnail: '/api/placeholder/300/200',
    status: 'draft',
  },
  {
    id: 2,
    title: 'Marketing Banner',
    type: 'Banner',
    lastModified: '1 day ago',
    thumbnail: '/api/placeholder/300/200',
    status: 'published',
  },
  {
    id: 3,
    title: 'Social Media Pack',
    type: 'Template',
    lastModified: '3 days ago',
    thumbnail: '/api/placeholder/300/200',
    status: 'draft',
  },
  {
    id: 4,
    title: 'Website Icons',
    type: 'Icon Set',
    lastModified: '1 week ago',
    thumbnail: '/api/placeholder/300/200',
    status: 'published',
  },
  {
    id: 5,
    title: 'App Interface',
    type: 'UI Design',
    lastModified: '2 weeks ago',
    thumbnail: '/api/placeholder/300/200',
    status: 'archived',
  },
];

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'Logo':
      return Palette;
    case 'Banner':
      return Image;
    case 'Template':
      return FileText;
    default:
      return FileText;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'published':
      return 'bg-green-500/10 text-green-600 hover:bg-green-500/20';
    case 'draft':
      return 'bg-yellow-500/10 text-yellow-600 hover:bg-yellow-500/20';
    case 'archived':
      return 'bg-gray-500/10 text-gray-600 hover:bg-gray-500/20';
    default:
      return 'bg-gray-500/10 text-gray-600 hover:bg-gray-500/20';
  }
};

export function ProjectGrid() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">My Projects</h2>
          <p className="text-muted-foreground">
            {projects.length} projects • Last updated 2 hours ago
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            All Projects
          </Button>
          <Button variant="outline" size="sm">
            Recent
          </Button>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {/* Create New Project Card */}
        <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-dashed border-2 border-border/40 hover:border-primary/50">
          <CardContent className="flex flex-col items-center justify-center p-6 min-h-[200px] text-center">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
              <Plus className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-medium mb-2">Create New Project</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Start with a blank canvas or choose a template
            </p>
            <Button size="sm" asChild>
              <Link href="/editor">
                Get Started
              </Link>
            </Button>
          </CardContent>
        </Card>

        {/* Screenshot Editor Card */}
        <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
          <CardContent className="p-0">
            <div className="relative aspect-[4/3] bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-t-lg flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-background/80 flex items-center justify-center">
                <Image className="w-8 h-8 text-blue-500" />
              </div>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1 flex-1">
                  <h3 className="font-medium leading-none group-hover:text-primary transition-colors cursor-pointer">
                    <Link href="/screenshot-editor">Screenshot Editor</Link>
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Add padding, backgrounds, and effects to images
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <Badge variant="secondary" className="text-xs">
                  Tool
                </Badge>
                <Badge variant="secondary" className="text-xs bg-blue-500/10 text-blue-600 hover:bg-blue-500/20">
                  New
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tweet Generator Card */}
        <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
          <CardContent className="p-0">
            <div className="relative aspect-[4/3] bg-gradient-to-br from-blue-400/10 to-blue-600/10 rounded-t-lg flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-background/80 flex items-center justify-center">
                <FileText className="w-8 h-8 text-blue-400" />
              </div>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1 flex-1">
                  <h3 className="font-medium leading-none group-hover:text-primary transition-colors cursor-pointer">
                    <Link href="/tweet-generator">Tweet Generator</Link>
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Create beautiful tweet images for social media
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <Badge variant="secondary" className="text-xs">
                  Generator
                </Badge>
                <Badge variant="secondary" className="text-xs bg-blue-500/10 text-blue-600 hover:bg-blue-500/20">
                  New
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Project Cards */}
        {projects.map((project) => {
          const TypeIcon = getTypeIcon(project.type);
          
          return (
            <Card key={project.id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-0">
                {/* Thumbnail */}
                <div className="relative aspect-[4/3] bg-gradient-to-br from-primary/10 to-blue-500/10 rounded-t-lg flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-background/80 flex items-center justify-center">
                    <TypeIcon className="w-8 h-8 text-primary" />
                  </div>
                  
                  {/* Actions Overlay */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 bg-background/80 hover:bg-background">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Copy className="mr-2 h-4 w-4" />
                          Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Share className="mr-2 h-4 w-4" />
                          Share
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1 flex-1">
                      <h3 className="font-medium leading-none group-hover:text-primary transition-colors cursor-pointer">
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {project.lastModified}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="text-xs">
                      {project.type}
                    </Badge>
                    <Badge 
                      variant="secondary" 
                      className={`text-xs ${getStatusColor(project.status)}`}
                    >
                      {project.status}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}