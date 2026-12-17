import { DndProvider } from "react-dnd"
import { HTML5Backend } from "react-dnd-html5-backend"
import { BookDesignerProvider, useBookDesigner } from "./components/BookDesignerContext"
import { ToolBar } from "./components/ToolBar"
import { Sidebar } from "./components/Sidebar"
import { EnhancedBookCanvas } from "./components/EnhancedBookCanvas"
import { PropertiesPanel } from "./components/PropertiesPanel"
import { PhotoLibrary } from "./components/PhotoLibrary"
import { ExportDialog } from "./components/ExportDialog"
import { Button } from "./components/ui/button"
import { Download } from "lucide-react"
import { Toaster } from "./components/ui/sonner"

function AppContent() {
  const { elements, selectedElementId, zoom } = useBookDesigner()

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Top Toolbar */}
      <ToolBar />
      
      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Pages & Templates */}
        <Sidebar />
        
        {/* Center Canvas */}
        <EnhancedBookCanvas />
        
        {/* Right Panel - Properties */}
        <PropertiesPanel />
        
        {/* Photo Library */}
        <PhotoLibrary />
      </div>
      
      {/* Status Bar */}
      <div className="h-8 bg-muted/50 border-t border-border flex items-center px-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-4">
          <span>Ready</span>
          <span>•</span>
          <span>800x600px</span>
          <span>•</span>
          <span>{elements.length} elements</span>
          <span>•</span>
          <span>Zoom: {zoom}%</span>
          {selectedElementId && (
            <>
              <span>•</span>
              <span>Selected: {selectedElementId}</span>
            </>
          )}
        </div>
        <div className="ml-auto flex items-center gap-4">
          <ExportDialog>
            <Button variant="ghost" size="sm" className="h-6 px-2">
              <Download className="w-3 h-3 mr-1" />
              Export
            </Button>
          </ExportDialog>
          <span>Coffee Table Book Designer v1.0</span>
        </div>
      </div>
      
      {/* Toast Notifications */}
      <Toaster />
    </div>
  )
}

export default function App() {
  return (
    <DndProvider backend={HTML5Backend}>
      <BookDesignerProvider>
        <AppContent />
      </BookDesignerProvider>
    </DndProvider>
  )
}