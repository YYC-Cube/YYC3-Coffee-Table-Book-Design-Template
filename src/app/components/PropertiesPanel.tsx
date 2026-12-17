import { Card } from "./ui/card"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Slider } from "./ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Separator } from "./ui/separator"
import { Badge } from "./ui/badge"
import { ScrollArea } from "./ui/scroll-area"
import { Textarea } from "./ui/textarea"
import { useBookDesigner } from "./BookDesignerContext"
import { 
  Type, 
  Image, 
  Palette, 
  AlignLeft, 
  AlignCenter, 
  AlignRight,
  Bold,
  Italic,
  Underline
} from "lucide-react"

export function PropertiesPanel() {
  const { 
    elements, 
    selectedElementId, 
    updateElement, 
    deleteElement 
  } = useBookDesigner()

  const selectedElement = elements.find(el => el.id === selectedElementId)

  if (!selectedElement) {
    return (
      <div className="w-80 bg-white border-l border-border flex items-center justify-center">
        <div className="text-center text-muted-foreground p-8">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Palette className="w-8 h-8" />
          </div>
          <h3 className="font-medium mb-2">No Selection</h3>
          <p className="text-sm">Select an element to edit its properties</p>
        </div>
      </div>
    )
  }

  const handleUpdateElement = (updates: any) => {
    updateElement(selectedElement.id, updates)
  }

  return (
    <div className="w-80 bg-white border-l border-border">
      <div className="p-4 border-b">
        <div className="flex items-center gap-2">
          {selectedElement.type === "text" ? (
            <Type className="w-4 h-4" />
          ) : (
            <Image className="w-4 h-4" />
          )}
          <h3 className="font-medium">
            {selectedElement.type === "text" ? "Text" : "Image"} Properties
          </h3>
        </div>
        <Badge variant="secondary" className="mt-2">
          Selected: {selectedElement.type === "text" ? "Text Block" : "Image"}
        </Badge>
      </div>

      <ScrollArea className="h-full">
        <div className="p-4 space-y-6">
          {/* Text-specific properties */}
          {selectedElement.type === "text" && (
            <>
              {/* Content */}
              <div className="space-y-3">
                <Label>Content</Label>
                <Textarea
                  value={selectedElement.content || ""}
                  onChange={(e) => handleUpdateElement({ content: e.target.value })}
                  placeholder="Enter your text..."
                  className="min-h-24"
                />
              </div>

              <Separator />

              {/* Typography */}
              <div className="space-y-3">
                <Label>Typography</Label>
                <div className="space-y-2">
                  <Select 
                    value={selectedElement.fontFamily || "Inter"} 
                    onValueChange={(value) => handleUpdateElement({ fontFamily: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Font Family" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Inter">Inter</SelectItem>
                      <SelectItem value="Georgia">Georgia</SelectItem>
                      <SelectItem value="Times New Roman">Times New Roman</SelectItem>
                      <SelectItem value="Helvetica">Helvetica</SelectItem>
                      <SelectItem value="Playfair Display">Playfair Display</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <Label className="text-xs">Size</Label>
                      <Input 
                        value={selectedElement.fontSize || 16} 
                        onChange={(e) => handleUpdateElement({ fontSize: parseInt(e.target.value) || 16 })}
                        type="number" 
                      />
                    </div>
                    <div className="flex-1">
                      <Label className="text-xs">Line Height</Label>
                      <Input defaultValue="1.5" type="number" step="0.1" />
                    </div>
                  </div>

                  <div className="flex gap-1">
                    <Button 
                      variant={selectedElement.fontWeight === "bold" ? "default" : "outline"} 
                      size="sm" 
                      className="flex-1"
                      onClick={() => handleUpdateElement({ 
                        fontWeight: selectedElement.fontWeight === "bold" ? "normal" : "bold" 
                      })}
                    >
                      <Bold className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Italic className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Underline className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Alignment */}
              <div className="space-y-3">
                <Label>Alignment</Label>
                <div className="flex gap-1">
                  <Button 
                    variant={selectedElement.textAlign === "left" ? "default" : "outline"} 
                    size="sm" 
                    className="flex-1"
                    onClick={() => handleUpdateElement({ textAlign: "left" })}
                  >
                    <AlignLeft className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant={selectedElement.textAlign === "center" ? "default" : "outline"} 
                    size="sm" 
                    className="flex-1"
                    onClick={() => handleUpdateElement({ textAlign: "center" })}
                  >
                    <AlignCenter className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant={selectedElement.textAlign === "right" ? "default" : "outline"} 
                    size="sm" 
                    className="flex-1"
                    onClick={() => handleUpdateElement({ textAlign: "right" })}
                  >
                    <AlignRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <Separator />

              {/* Colors */}
              <div className="space-y-3">
                <Label>Colors</Label>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label className="text-xs">Text</Label>
                    <div className="flex items-center gap-2 mt-1">
                      <div 
                        className="w-8 h-8 rounded border"
                        style={{ backgroundColor: selectedElement.color || "#000000" }}
                      ></div>
                      <Input 
                        value={selectedElement.color || "#000000"} 
                        onChange={(e) => handleUpdateElement({ color: e.target.value })}
                        className="text-xs" 
                      />
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs">Background</Label>
                    <div className="flex items-center gap-2 mt-1">
                      <div 
                        className="w-8 h-8 border-2 border-dashed rounded"
                        style={{ backgroundColor: selectedElement.backgroundColor || "transparent" }}
                      ></div>
                      <Input 
                        value={selectedElement.backgroundColor || ""} 
                        onChange={(e) => handleUpdateElement({ backgroundColor: e.target.value })}
                        placeholder="Transparent" 
                        className="text-xs" 
                      />
                    </div>
                  </div>
                </div>
              </div>

              <Separator />
            </>
          )}

          {/* Position & Size */}
          <div className="space-y-3">
            <Label>Position & Size</Label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label className="text-xs">X</Label>
                <Input 
                  value={selectedElement.x} 
                  onChange={(e) => handleUpdateElement({ x: parseInt(e.target.value) || 0 })}
                  type="number" 
                />
              </div>
              <div>
                <Label className="text-xs">Y</Label>
                <Input 
                  value={selectedElement.y} 
                  onChange={(e) => handleUpdateElement({ y: parseInt(e.target.value) || 0 })}
                  type="number" 
                />
              </div>
              <div>
                <Label className="text-xs">Width</Label>
                <Input 
                  value={selectedElement.width} 
                  onChange={(e) => handleUpdateElement({ width: parseInt(e.target.value) || 100 })}
                  type="number" 
                />
              </div>
              <div>
                <Label className="text-xs">Height</Label>
                <Input 
                  value={selectedElement.height} 
                  onChange={(e) => handleUpdateElement({ height: parseInt(e.target.value) || 100 })}
                  type="number" 
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Actions */}
          <div className="space-y-2">
            <Button variant="outline" className="w-full">
              <Palette className="w-4 h-4 mr-2" />
              More Styles
            </Button>
            <Button variant="outline" className="w-full">
              Duplicate Element
            </Button>
            <Button 
              variant="destructive" 
              className="w-full"
              onClick={() => deleteElement(selectedElement.id)}
            >
              Delete Element
            </Button>
          </div>
        </div>
      </ScrollArea>
    </div>
  )
}