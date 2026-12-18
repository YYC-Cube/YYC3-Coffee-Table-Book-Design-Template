import { useRef, useState, useCallback } from "react"
import { Card } from "./ui/card"
import { Button } from "./ui/button"
import { ImageWithFallback } from "./figma/ImageWithFallback"
import { AspectRatio } from "./ui/aspect-ratio"
import { Badge } from "./ui/badge"
import { useBookDesigner } from "./BookDesignerContext"
import { useDrop, useDrag } from "react-dnd"
import { Move, Type, Image, MoreHorizontal, Trash2 } from "lucide-react"

interface DraggableElementProps {
  element: any
  isSelected: boolean
  onSelect: () => void
}

function DraggableElement({ element, isSelected, onSelect }: DraggableElementProps) {
  const { updateElement, deleteElement } = useBookDesigner()
  const [isDragging, setIsDragging] = useState(false)
  const elementRef = useRef<HTMLDivElement>(null)

  const [{ isDrag }, drag] = useDrag({
    type: "canvas-element",
    item: { id: element.id },
    collect: (monitor) => ({
      isDrag: monitor.isDragging()
    }),
    end: () => setIsDragging(false)
  })

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button !== 0) return // Only left click
    setIsDragging(true)
    onSelect()

    const startX = e.clientX - element.x
    const startY = e.clientY - element.y

    const handleMouseMove = (e: MouseEvent) => {
      const newX = Math.max(0, e.clientX - startX)
      const newY = Math.max(0, e.clientY - startY)
      
      updateElement(element.id, { x: newX, y: newY })
    }

    const handleMouseUp = () => {
      setIsDragging(false)
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
    }

    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseup", handleMouseUp)
  }, [element, onSelect, updateElement])

  const handleResize = useCallback((direction: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const startX = e.clientX
    const startY = e.clientY
    const startWidth = element.width
    const startHeight = element.height
    const startElementX = element.x
    const startElementY = element.y

    const handleMouseMove = (e: MouseEvent) => {
      const deltaX = e.clientX - startX
      const deltaY = e.clientY - startY

      let newWidth = startWidth
      let newHeight = startHeight
      let newX = startElementX
      let newY = startElementY

      if (direction.includes("e")) newWidth = Math.max(50, startWidth + deltaX)
      if (direction.includes("w")) {
        newWidth = Math.max(50, startWidth - deltaX)
        newX = startElementX + deltaX
      }
      if (direction.includes("s")) newHeight = Math.max(50, startHeight + deltaY)
      if (direction.includes("n")) {
        newHeight = Math.max(50, startHeight - deltaY)
        newY = startElementY + deltaY
      }

      updateElement(element.id, {
        width: newWidth,
        height: newHeight,
        x: newX,
        y: newY
      })
    }

    const handleMouseUp = () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
    }

    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseup", handleMouseUp)
  }, [element, updateElement])

  return (
    <div
      ref={elementRef}
      className={`absolute border-2 cursor-move group select-none ${
        isSelected 
          ? "border-blue-500 bg-blue-50/20" 
          : "border-transparent hover:border-gray-300"
      } ${isDragging ? "opacity-70" : ""}`}
      style={{
        left: element.x,
        top: element.y,
        width: element.width,
        height: element.height,
      }}
      onMouseDown={handleMouseDown}
      onClick={(e) => {
        e.stopPropagation()
        onSelect()
      }}
    >
      {element.type === "image" && element.src && (
        <ImageWithFallback
          src={element.src}
          alt="Book content"
          className="w-full h-full object-cover rounded pointer-events-none"
        />
      )}
      
      {element.type === "text" && (
        <div 
          className="w-full h-full p-4 whitespace-pre-line pointer-events-none overflow-hidden"
          style={{
            fontSize: element.fontSize || 16,
            fontFamily: element.fontFamily || "Inter",
            fontWeight: element.fontWeight || "normal",
            textAlign: element.textAlign || "left",
            color: element.color || "#000000",
            backgroundColor: element.backgroundColor || "transparent",
            lineHeight: 1.5
          }}
        >
          {element.content}
        </div>
      )}

      {/* Element Controls */}
      {isSelected && (
        <>
          {/* Corner Handles */}
          <div 
            className="absolute -top-1 -left-1 w-3 h-3 bg-blue-500 border border-white rounded-full cursor-nw-resize"
            onMouseDown={(e) => handleResize("nw", e)}
          ></div>
          <div 
            className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 border border-white rounded-full cursor-ne-resize"
            onMouseDown={(e) => handleResize("ne", e)}
          ></div>
          <div 
            className="absolute -bottom-1 -left-1 w-3 h-3 bg-blue-500 border border-white rounded-full cursor-sw-resize"
            onMouseDown={(e) => handleResize("sw", e)}
          ></div>
          <div 
            className="absolute -bottom-1 -right-1 w-3 h-3 bg-blue-500 border border-white rounded-full cursor-se-resize"
            onMouseDown={(e) => handleResize("se", e)}
          ></div>
          
          {/* Edge Handles */}
          <div 
            className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-blue-500 border border-white rounded-full cursor-n-resize"
            onMouseDown={(e) => handleResize("n", e)}
          ></div>
          <div 
            className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-blue-500 border border-white rounded-full cursor-s-resize"
            onMouseDown={(e) => handleResize("s", e)}
          ></div>
          <div 
            className="absolute -left-1 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-blue-500 border border-white rounded-full cursor-w-resize"
            onMouseDown={(e) => handleResize("w", e)}
          ></div>
          <div 
            className="absolute -right-1 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-blue-500 border border-white rounded-full cursor-e-resize"
            onMouseDown={(e) => handleResize("e", e)}
          ></div>
          
          {/* Control Toolbar */}
          <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 flex items-center gap-1">
            <Button size="sm" variant="outline" className="h-6 px-2">
              <Move className="w-3 h-3 mr-1" />
              {element.type === "image" ? <Image className="w-3 h-3" /> : <Type className="w-3 h-3" />}
            </Button>
            <Button 
              size="sm" 
              variant="outline" 
              className="h-6 px-2"
              onClick={(e) => {
                e.stopPropagation()
                deleteElement(element.id)
              }}
            >
              <Trash2 className="w-3 h-3" />
            </Button>
          </div>
        </>
      )}
    </div>
  )
}

export function EnhancedBookCanvas() {
  const { 
    elements, 
    selectedElementId, 
    selectElement, 
    addElement, 
    currentPage, 
    zoom,
    canvasSize 
  } = useBookDesigner()

  const [{ isOver }, drop] = useDrop({
    accept: ["image", "text"],
    drop: (item: any, monitor) => {
      const offset = monitor.getDropResult()
      const clientOffset = monitor.getClientOffset()
      
      if (clientOffset && item.image) {
        // Calculate position relative to canvas
        const canvasRect = document.getElementById("book-canvas")?.getBoundingClientRect()
        if (canvasRect) {
          const x = clientOffset.x - canvasRect.left - 150 // Center the image
          const y = clientOffset.y - canvasRect.top - 100
          
          addElement({
            type: "image",
            x: Math.max(0, x),
            y: Math.max(0, y),
            width: 300,
            height: 200,
            src: item.image.src
          })
        }
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver()
    })
  })

  const handleCanvasClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      selectElement(null)
    }
  }

  const handleAddText = () => {
    addElement({
      type: "text",
      x: 100,
      y: 100,
      width: 300,
      height: 100,
      content: "Double click to edit text",
      fontSize: 16,
      fontFamily: "Inter",
      textAlign: "left",
      color: "#000000"
    })
  }

  return (
    <div className="flex-1 bg-gray-100 p-8 overflow-auto">
      <div className="max-w-4xl mx-auto">
        {/* Page Info */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Badge variant="outline">Page {currentPage} of 5</Badge>
            <h2>Chapter 1: Mountain Adventures</h2>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleAddText}>
              <Type className="w-4 h-4 mr-2" />
              Add Text
            </Button>
            <Button variant="outline" size="sm">Preview</Button>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Canvas */}
        <Card className="bg-white shadow-lg">
          <AspectRatio ratio={4/3} className="relative overflow-hidden">
            <div 
              id="book-canvas"
              ref={(element) => { drop(element) }}
              className={`w-full h-full relative cursor-crosshair ${isOver ? "bg-blue-50" : ""}`}
              style={{ 
                minHeight: "600px",
                transform: `scale(${zoom / 100})`,
                transformOrigin: "top left"
              }}
              onClick={handleCanvasClick}
            >
              {/* Grid Background */}
              <div 
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
                  `,
                  backgroundSize: "20px 20px"
                }}
              />

              {/* Drop Zone Indicator */}
              {isOver && (
                <div className="absolute inset-0 border-4 border-dashed border-blue-400 bg-blue-50/50 flex items-center justify-center">
                  <div className="text-center text-blue-600">
                    <Image className="w-12 h-12 mx-auto mb-2" />
                    <p>Drop image here</p>
                  </div>
                </div>
              )}

              {/* Canvas Elements */}
              {elements.map((element) => (
                <DraggableElement
                  key={element.id}
                  element={element}
                  isSelected={selectedElementId === element.id}
                  onSelect={() => selectElement(element.id)}
                />
              ))}

              {/* Empty State */}
              {elements.length === 0 && !isOver && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center text-gray-400">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 max-w-md">
                      <Image className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">Drag photos and text blocks here</p>
                      <p className="text-xs mt-1">Or use layout templates from the sidebar</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </AspectRatio>
        </Card>

        {/* Page Navigation */}
        <div className="flex items-center justify-center gap-4 mt-6">
          <Button variant="outline">← Previous Page</Button>
          <div className="flex gap-1">
            {[1,2,3,4,5].map((page) => (
              <Button 
                key={page}
                variant={page === currentPage ? "default" : "ghost"}
                size="sm"
                className="w-8 h-8 p-0"
              >
                {page}
              </Button>
            ))}
          </div>
          <Button variant="outline">Next Page →</Button>
        </div>
      </div>
    </div>
  )
}