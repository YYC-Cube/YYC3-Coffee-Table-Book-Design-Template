import { Button } from "./ui/button"
import { Separator } from "./ui/separator"
import { Badge } from "./ui/badge"
import { ExportDialog } from "./ExportDialog"
import { useBookDesigner } from "./BookDesignerContext"
import { 
  Type, 
  Image, 
  Layout, 
  AlignLeft, 
  AlignCenter, 
  AlignRight,
  Bold,
  Italic,
  Underline,
  Save,
  Download,
  Undo,
  Redo,
  ZoomIn,
  ZoomOut
} from "lucide-react"
import { toast } from "sonner-2.0.3"

export function ToolBar() {
  const { 
    selectedElementId, 
    updateElement, 
    addElement, 
    zoom, 
    setZoom,
    elements 
  } = useBookDesigner()

  const selectedElement = elements.find(el => el.id === selectedElementId)

  const handleSave = () => {
    // Simulate save functionality
    toast.success("Book saved successfully!")
  }

  const handleZoomIn = () => {
    setZoom(Math.min(200, zoom + 25))
  }

  const handleZoomOut = () => {
    setZoom(Math.max(25, zoom - 25))
  }

  const handleAddText = () => {
    addElement({
      type: "text",
      x: 100,
      y: 100,
      width: 300,
      height: 100,
      content: "Click to edit text",
      fontSize: 16,
      fontFamily: "Inter",
      textAlign: "left",
      color: "#000000"
    })
  }

  const handleTextAlignment = (align: "left" | "center" | "right") => {
    if (selectedElement && selectedElement.type === "text") {
      updateElement(selectedElement.id, { textAlign: align })
    }
  }

  const handleTextStyle = (style: "bold" | "italic" | "underline") => {
    if (selectedElement && selectedElement.type === "text") {
      let updates: any = {}
      
      if (style === "bold") {
        updates.fontWeight = selectedElement.fontWeight === "bold" ? "normal" : "bold"
      }
      // Note: italic and underline would need more complex text styling implementation
      
      updateElement(selectedElement.id, updates)
    }
  }

  return (
    <div className="h-16 bg-white border-b border-border flex items-center px-4 gap-4">
      {/* File Operations */}
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={handleSave}>
          <Save className="w-4 h-4 mr-2" />
          Save
        </Button>
        <ExportDialog>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </ExportDialog>
      </div>

      <Separator orientation="vertical" className="h-8" />

      {/* History */}
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="sm">
          <Undo className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Redo className="w-4 h-4" />
        </Button>
      </div>

      <Separator orientation="vertical" className="h-8" />

      {/* Text Formatting */}
      <div className="flex items-center gap-1">
        <Button 
          variant={selectedElement?.fontWeight === "bold" ? "default" : "ghost"} 
          size="sm"
          disabled={!selectedElement || selectedElement.type !== "text"}
          onClick={() => handleTextStyle("bold")}
        >
          <Bold className="w-4 h-4" />
        </Button>
        <Button 
          variant="ghost" 
          size="sm"
          disabled={!selectedElement || selectedElement.type !== "text"}
          onClick={() => handleTextStyle("italic")}
        >
          <Italic className="w-4 h-4" />
        </Button>
        <Button 
          variant="ghost" 
          size="sm"
          disabled={!selectedElement || selectedElement.type !== "text"}
          onClick={() => handleTextStyle("underline")}
        >
          <Underline className="w-4 h-4" />
        </Button>
      </div>

      <Separator orientation="vertical" className="h-8" />

      {/* Alignment */}
      <div className="flex items-center gap-1">
        <Button 
          variant={selectedElement?.textAlign === "left" ? "default" : "ghost"} 
          size="sm"
          disabled={!selectedElement || selectedElement.type !== "text"}
          onClick={() => handleTextAlignment("left")}
        >
          <AlignLeft className="w-4 h-4" />
        </Button>
        <Button 
          variant={selectedElement?.textAlign === "center" ? "default" : "ghost"} 
          size="sm"
          disabled={!selectedElement || selectedElement.type !== "text"}
          onClick={() => handleTextAlignment("center")}
        >
          <AlignCenter className="w-4 h-4" />
        </Button>
        <Button 
          variant={selectedElement?.textAlign === "right" ? "default" : "ghost"} 
          size="sm"
          disabled={!selectedElement || selectedElement.type !== "text"}
          onClick={() => handleTextAlignment("right")}
        >
          <AlignRight className="w-4 h-4" />
        </Button>
      </div>

      <Separator orientation="vertical" className="h-8" />

      {/* Insert Elements */}
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={handleAddText}>
          <Type className="w-4 h-4 mr-2" />
          Text
        </Button>
        <Button variant="outline" size="sm">
          <Image className="w-4 h-4 mr-2" />
          Photo
        </Button>
        <Button variant="outline" size="sm">
          <Layout className="w-4 h-4 mr-2" />
          Layout
        </Button>
      </div>

      <Separator orientation="vertical" className="h-8" />

      {/* Zoom */}
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="sm" onClick={handleZoomOut}>
          <ZoomOut className="w-4 h-4" />
        </Button>
        <Badge variant="outline">{zoom}%</Badge>
        <Button variant="ghost" size="sm" onClick={handleZoomIn}>
          <ZoomIn className="w-4 h-4" />
        </Button>
      </div>

      {/* Project Title */}
      <div className="ml-auto">
        <Badge variant="secondary">My Coffee Table Book</Badge>
      </div>
    </div>
  )
}