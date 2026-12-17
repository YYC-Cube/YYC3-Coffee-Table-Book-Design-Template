import { createContext, useContext, useState, useCallback } from "react"

export interface CanvasElement {
  id: string
  type: "text" | "image"
  x: number
  y: number
  width: number
  height: number
  content?: string
  src?: string
  fontSize?: number
  fontFamily?: string
  fontWeight?: string
  textAlign?: "left" | "center" | "right"
  color?: string
  backgroundColor?: string
}

export interface UploadedImage {
  id: string
  name: string
  src: string
  size: number
  dimensions: { width: number; height: number }
  uploadedAt: Date
}

interface BookDesignerState {
  elements: CanvasElement[]
  selectedElementId: string | null
  uploadedImages: UploadedImage[]
  currentPage: number
  zoom: number
  canvasSize: { width: number; height: number }
}

interface BookDesignerActions {
  addElement: (element: Omit<CanvasElement, "id">) => void
  updateElement: (id: string, updates: Partial<CanvasElement>) => void
  deleteElement: (id: string) => void
  selectElement: (id: string | null) => void
  addUploadedImage: (image: Omit<UploadedImage, "id">) => void
  setZoom: (zoom: number) => void
  setCurrentPage: (page: number) => void
}

const BookDesignerContext = createContext<BookDesignerState & BookDesignerActions | null>(null)

export function BookDesignerProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<BookDesignerState>({
    elements: [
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
        content: "The Perfect Morning\n\nThere's something magical about the first light of dawn breaking through mountain peaks. This moment, captured in the Swiss Alps, represents the beginning of an adventure that would change everything.",
        fontSize: 16,
        fontFamily: "Inter",
        textAlign: "left",
        color: "#000000"
      }
    ],
    selectedElementId: null,
    uploadedImages: [],
    currentPage: 3,
    zoom: 75,
    canvasSize: { width: 800, height: 600 }
  })

  const addElement = useCallback((element: Omit<CanvasElement, "id">) => {
    const newElement: CanvasElement = {
      ...element,
      id: Date.now().toString()
    }
    setState(prev => ({
      ...prev,
      elements: [...prev.elements, newElement],
      selectedElementId: newElement.id
    }))
  }, [])

  const updateElement = useCallback((id: string, updates: Partial<CanvasElement>) => {
    setState(prev => ({
      ...prev,
      elements: prev.elements.map(el => 
        el.id === id ? { ...el, ...updates } : el
      )
    }))
  }, [])

  const deleteElement = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      elements: prev.elements.filter(el => el.id !== id),
      selectedElementId: prev.selectedElementId === id ? null : prev.selectedElementId
    }))
  }, [])

  const selectElement = useCallback((id: string | null) => {
    setState(prev => ({ ...prev, selectedElementId: id }))
  }, [])

  const addUploadedImage = useCallback((image: Omit<UploadedImage, "id">) => {
    const newImage: UploadedImage = {
      ...image,
      id: Date.now().toString()
    }
    setState(prev => ({
      ...prev,
      uploadedImages: [...prev.uploadedImages, newImage]
    }))
  }, [])

  const setZoom = useCallback((zoom: number) => {
    setState(prev => ({ ...prev, zoom }))
  }, [])

  const setCurrentPage = useCallback((page: number) => {
    setState(prev => ({ ...prev, currentPage: page }))
  }, [])

  const value = {
    ...state,
    addElement,
    updateElement,
    deleteElement,
    selectElement,
    addUploadedImage,
    setZoom,
    setCurrentPage
  }

  return (
    <BookDesignerContext.Provider value={value}>
      {children}
    </BookDesignerContext.Provider>
  )
}

export function useBookDesigner() {
  const context = useContext(BookDesignerContext)
  if (!context) {
    throw new Error("useBookDesigner must be used within BookDesignerProvider")
  }
  return context
}