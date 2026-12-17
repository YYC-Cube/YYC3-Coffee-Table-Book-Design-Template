import { useState } from "react"
import { Card } from "./ui/card"
import { Button } from "./ui/button"
import { ImageWithFallback } from "./figma/ImageWithFallback"
import { AspectRatio } from "./ui/aspect-ratio"
import { Badge } from "./ui/badge"
import { Move, Type, Image, MoreHorizontal } from "lucide-react"

interface CanvasElement {
  id: string
  type: "text" | "image"
  x: number
  y: number
  width: number
  height: number
  content?: string
  src?: string
}

export function BookCanvas() {
  const [selectedElement, setSelectedElement] = useState<string | null>(null)
  const [elements] = useState<CanvasElement[]>([
    {
      id: "1",
      type: "image",
      x: 50,
      y: 100,
      width: 400,
      height: 300,
      src: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&h=600&fit=crop"
    },
    {
      id: "2",
      type: "text",
      x: 480,
      y: 120,
      width: 300,
      height: 200,
      content: "The Perfect Morning\n\nThere's something magical about the first light of dawn breaking through mountain peaks. This moment, captured in the Swiss Alps, represents the beginning of an adventure that would change everything."
    }
  ])

  return (
    <div className="flex-1 bg-gray-100 p-8 overflow-auto">
      <div className="max-w-4xl mx-auto">
        {/* Page Info */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Badge variant="outline">Page 3 of 5</Badge>
            <h2>Chapter 1: Mountain Adventures</h2>
          </div>
          <div className="flex items-center gap-2">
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
              className="w-full h-full relative cursor-crosshair"
              style={{ minHeight: "600px" }}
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

              {/* Canvas Elements */}
              {elements.map((element) => (
                <div
                  key={element.id}
                  className={`absolute border-2 cursor-move group ${
                    selectedElement === element.id 
                      ? "border-blue-500 bg-blue-50/20" 
                      : "border-transparent hover:border-gray-300"
                  }`}
                  style={{
                    left: element.x,
                    top: element.y,
                    width: element.width,
                    height: element.height,
                  }}
                  onClick={() => setSelectedElement(element.id)}
                >
                  {element.type === "image" && element.src && (
                    <ImageWithFallback
                      src={element.src}
                      alt="Book content"
                      className="w-full h-full object-cover rounded"
                    />
                  )}
                  
                  {element.type === "text" && (
                    <div className="w-full h-full p-4 text-sm leading-relaxed whitespace-pre-line">
                      {element.content}
                    </div>
                  )}

                  {/* Element Controls */}
                  {selectedElement === element.id && (
                    <>
                      {/* Corner Handles */}
                      <div className="absolute -top-1 -left-1 w-3 h-3 bg-blue-500 border border-white rounded-full cursor-nw-resize"></div>
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 border border-white rounded-full cursor-ne-resize"></div>
                      <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-blue-500 border border-white rounded-full cursor-sw-resize"></div>
                      <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-blue-500 border border-white rounded-full cursor-se-resize"></div>
                      
                      {/* Move Handle */}
                      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
                        <Button size="sm" variant="outline" className="h-6 px-2">
                          <Move className="w-3 h-3 mr-1" />
                          {element.type === "image" ? <Image className="w-3 h-3" /> : <Type className="w-3 h-3" />}
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              ))}

              {/* Placeholder Elements */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center text-gray-400">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 max-w-md">
                    <Image className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">Drag photos and text blocks here</p>
                    <p className="text-xs mt-1">Or use layout templates from the sidebar</p>
                  </div>
                </div>
              </div>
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
                variant={page === 3 ? "default" : "ghost"}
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