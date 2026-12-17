import { Card } from "./ui/card"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { Separator } from "./ui/separator"
import { ScrollArea } from "./ui/scroll-area"
import { Plus, FileImage, Type, Grid, Columns, Square } from "lucide-react"

interface LayoutTemplate {
  id: string
  name: string
  icon: React.ReactNode
  preview: string
}

const layoutTemplates: LayoutTemplate[] = [
  {
    id: "full-photo",
    name: "Full Photo",
    icon: <FileImage className="w-4 h-4" />,
    preview: "A full-page photo layout"
  },
  {
    id: "photo-text",
    name: "Photo + Text",
    icon: <Columns className="w-4 h-4" />,
    preview: "Photo with text column"
  },
  {
    id: "text-only",
    name: "Text Only",
    icon: <Type className="w-4 h-4" />,
    preview: "Text-focused layout"
  },
  {
    id: "gallery",
    name: "Photo Gallery",
    icon: <Grid className="w-4 h-4" />,
    preview: "Multiple photos grid"
  },
  {
    id: "title-page",
    name: "Title Page",
    icon: <Square className="w-4 h-4" />,
    preview: "Chapter or section title"
  }
]

const pages = [
  { id: 1, title: "Cover", type: "cover" },
  { id: 2, title: "Introduction", type: "text" },
  { id: 3, title: "Chapter 1", type: "photo-text" },
  { id: 4, title: "Gallery", type: "gallery" },
  { id: 5, title: "Chapter 2", type: "photo-text" },
]

export function Sidebar() {
  return (
    <div className="w-80 bg-muted/30 border-r border-border flex flex-col">
      {/* Pages Section */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium">Pages</h3>
          <Button size="sm" variant="outline">
            <Plus className="w-4 h-4 mr-1" />
            Add
          </Button>
        </div>
        
        <ScrollArea className="h-48">
          <div className="space-y-2">
            {pages.map((page, index) => (
              <Card key={page.id} className={`p-3 cursor-pointer hover:bg-accent/50 transition-colors ${index === 2 ? 'ring-2 ring-primary' : ''}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{page.title}</p>
                    <p className="text-xs text-muted-foreground">Page {page.id}</p>
                  </div>
                  <div className="w-8 h-10 bg-white border rounded-sm flex items-center justify-center">
                    <div className="w-6 h-8 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xs"></div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </div>

      <Separator />

      {/* Layout Templates */}
      <div className="p-4 flex-1">
        <h3 className="font-medium mb-3">Layout Templates</h3>
        
        <ScrollArea className="h-full">
          <div className="space-y-3">
            {layoutTemplates.map((template) => (
              <Card key={template.id} className="p-3 cursor-pointer hover:bg-accent/50 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-16 bg-white border rounded-sm flex items-center justify-center">
                    {template.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{template.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">{template.preview}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}