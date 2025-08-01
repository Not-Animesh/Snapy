import { EditorHeader } from '@/components/editor/editor-header';
import { EditorSidebar } from '@/components/editor/editor-sidebar';
import { EditorCanvas } from '@/components/editor/editor-canvas';
import { EditorPropertiesPanel } from '@/components/editor/editor-properties-panel';

export default function Editor() {
  return (
    <div className="h-screen flex flex-col bg-background">
      <EditorHeader />
      <div className="flex-1 flex overflow-hidden">
        <EditorSidebar />
        <EditorCanvas />
        <EditorPropertiesPanel />
      </div>
    </div>
  );
}