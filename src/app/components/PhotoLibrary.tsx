import { useRef, useState } from "react"
import { Card } from "./ui/card"
import { Button } from "./ui/button"
import { ScrollArea } from "./ui/scroll-area"
import { Input } from "./ui/input"
import { Badge } from "./ui/badge"
import { Separator } from "./ui/separator"
import { ImageWithFallback } from "./figma/ImageWithFallback"
import { useBookDesigner } from "./BookDesignerContext"
import { useDrag } from "react-dnd"
import { 
  Upload, 
  Search, 
  Image as ImageIcon, 
  Grid, 
  List,
  Trash2,
  Download
} from "lucide-react"
import { toast } from "sonner-2.0.3"

interface DraggableImageProps {
  image: any
  viewMode: "grid" | "list"
}

function DraggableImage({ image, viewMode }: DraggableImageProps) {
  const { addElement } = useBookDesigner()
  
  const [{ isDragging }, drag] = useDrag({
    type: "image",
    item: { image },
    collect: (monitor) => ({
      isDragging: monitor.isDragging()
    })
  })

  const handleAddToCanvas = () => {
    addElement({
      type: "image",
      x: 100,
      y: 100,
      width: 300,
      height: 200,
      src: image.src
    })
    toast.success("Image added to canvas")
  }

  if (viewMode === "list") {
    return (
      <Card 
        ref={(element) => { drag(element) }}
        className={`p-3 cursor-move transition-all ${isDragging ? "opacity-50" : "hover:shadow-md"}`}
      >
        <div className="flex items-center gap-3">
          <div className="w-16 h-12 bg-gray-100 rounded overflow-hidden flex-shrink-0">
            <ImageWithFallback 
              src={image.src} 
              alt={image.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{image.name}</p>
            <p className="text-xs text-muted-foreground">
              {image.dimensions.width} × {image.dimensions.height}
            </p>
            <p className="text-xs text-muted-foreground">
              {(image.size / 1024).toFixed(1)} KB
            </p>
          </div>
          <div className="flex items-center gap-1">
            <Button size="sm" variant="ghost" onClick={handleAddToCanvas}>
              <ImageIcon className="w-4 h-4" />
            </Button>
            <Button size="sm" variant="ghost">
              <Download className="w-4 h-4" />
            </Button>
            <Button size="sm" variant="ghost">
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card 
      ref={(element) => { drag(element) }}
      className={`p-2 cursor-move transition-all ${isDragging ? "opacity-50" : "hover:shadow-md"}`}
    >
      <div className="aspect-square bg-gray-100 rounded overflow-hidden mb-2">
        <ImageWithFallback 
          src={image.src} 
          alt={image.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="space-y-1">
        <p className="text-xs font-medium truncate">{image.name}</p>
        <p className="text-xs text-muted-foreground">
          {image.dimensions.width} × {image.dimensions.height}
        </p>
        <div className="flex gap-1">
          <Button size="sm" variant="ghost" className="h-6 px-1 flex-1" onClick={handleAddToCanvas}>
            <ImageIcon className="w-3 h-3" />
          </Button>
          <Button size="sm" variant="ghost" className="h-6 px-1">
            <Trash2 className="w-3 h-3" />
          </Button>
        </div>
      </div>
    </Card>
  )
}

export function PhotoLibrary() {
  const { uploadedImages, addUploadedImage } = useBookDesigner()
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [searchQuery, setSearchQuery] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files) return

    Array.from(files).forEach(file => {
      if (file.type.startsWith("image/")) {
        const reader = new FileReader()
        reader.onload = (e) => {
          const img = new Image()
          img.onload = () => {
            addUploadedImage({
              name: file.name,
              src: e.target?.result as string,
              size: file.size,
              dimensions: { width: img.width, height: img.height },
              uploadedAt: new Date()
            })
            toast.success(`${file.name} uploaded successfully`)
          }
          img.src = e.target?.result as string
        }
        reader.readAsDataURL(file)
      }
    })

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const filteredImages = uploadedImages.filter(img =>
    img.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="w-80 bg-white border-l border-border flex flex-col">
      {/* Header */}
      <div className="p-4 border-b">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium">Photo Library</h3>
          <Badge variant="secondary">{uploadedImages.length} photos</Badge>
        </div>
        
        {/* Upload Button */}
        <Button 
          onClick={() => fileInputRef.current?.click()}
          className="w-full mb-3"
          size="sm"
        >
          <Upload className="w-4 h-4 mr-2" />
          Upload Photos
        </Button>
        
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileUpload}
          className="hidden"
        />

        {/* Search */}
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search photos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* View Mode Toggle */}
        <div className="flex gap-1">
          <Button
            variant={viewMode === "grid" ? "default" : "outline"}
            size="sm"
            className="flex-1"
            onClick={() => setViewMode("grid")}
          >
            <Grid className="w-4 h-4" />
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="sm"
            className="flex-1"
            onClick={() => setViewMode("list")}
          >
            <List className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <Separator />

      {/* Sample Images Section */}
      <div className="p-4 border-b">
        <h4 className="text-sm font-medium mb-3">Sample Images</h4>
        <div className="grid grid-cols-2 gap-2">
          {[
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
            "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400",
            "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=400",
            "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400"
          ].map((src, index) => (
            <DraggableImage
              key={`sample-${index}`}
              image={{
                id: `sample-${index}`,
                name: `Sample ${index + 1}`,
                src,
                size: 150000,
                dimensions: { width: 400, height: 300 },
                uploadedAt: new Date()
              }}
              viewMode="grid"
            />
          ))}
        </div>
      </div>

      {/* Uploaded Images */}
      <div className="flex-1 p-4">
        <h4 className="text-sm font-medium mb-3">Uploaded Images</h4>
        
        {filteredImages.length === 0 ? (
          <div className="text-center py-8">
            <ImageIcon className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm text-muted-foreground mb-2">
              {uploadedImages.length === 0 ? "No photos uploaded yet" : "No photos match your search"}
            </p>
            {uploadedImages.length === 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload your first photo
              </Button>
            )}
          </div>
        ) : (
          <ScrollArea className="h-full">
            <div className={viewMode === "grid" ? "grid grid-cols-2 gap-2" : "space-y-2"}>
              {filteredImages.map((image) => (
                <DraggableImage
                  key={image.id}
                  image={image}
                  viewMode={viewMode}
                />
              ))}
            </div>
          </ScrollArea>
        )}
      </div>
    </div>
  )
}