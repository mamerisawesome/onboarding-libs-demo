"use client"

import { useEffect, useRef, useState } from "react"
import { driver, type Driver } from "driver.js"
import "driver.js/dist/driver.css"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TranslationTool } from "./translation-tool"
import { DocumentSearch } from "./document-search"
import {
  Play,
  Zap,
  ListTodo,
  SkipForward,
  Sparkles,
  Check,
  Target,
  Route,
  Info,
} from "lucide-react"

export function DriverTab() {
  const driverRef = useRef<Driver | null>(null)
  const [todoProgress, setTodoProgress] = useState<boolean[]>([false, false, false, false])
  const [showSkipOption, setShowSkipOption] = useState(true)

  useEffect(() => {
    return () => {
      if (driverRef.current) {
        driverRef.current.destroy()
      }
    }
  }, [])

  const startDocumentSearchTour = () => {
    if (driverRef.current) driverRef.current.destroy()
    
    driverRef.current = driver({
      showProgress: true,
      progressText: "Step {{current}} of {{total}}",
      animate: true,
      smoothScroll: true,
      allowClose: true,
      nextBtnText: "Next →",
      prevBtnText: "← Back",
      doneBtnText: "Finish Tour",
      steps: [
        {
          element: "#inventory-system",
          popover: {
            title: "📦 Inventory System",
            description: "Welcome to the Inventory System demo! Search SKUs, filter stock flags, and spot low-inventory risks fast.",
            side: "top",
            align: "center",
          },
        },
        {
          element: "#inventory-analytics-sidebar",
          popover: {
            title: "📊 Analytics Dashboard",
            description: "This sidebar summarizes inventory health at a glance: total items and low-stock counts.",
            side: "right",
            align: "start",
          },
        },
        {
          element: "#inventory-search-input",
          popover: {
            title: "🔍 Search by SKU or Name",
            description: "Start here. Search across item names and SKUs to find exactly what you need.",
            side: "bottom",
            align: "start",
          },
        },
        {
          element: "#inventory-filters-section",
          popover: {
            title: "⚙️ Advanced Filters",
            description: "Narrow results by category, supplier, and stock flags. Combine filters for precise queries.",
            side: "top",
            align: "center",
          },
        },
        {
          element: "#category-filter-select",
          popover: {
            title: "🗂️ Filter by Category",
            description: "Quickly focus on a slice of your catalog, like Peripherals or Shipping supplies.",
            side: "bottom",
            align: "start",
          },
        },
        {
          element: "#supplier-filter-select",
          popover: {
            title: "🏭 Filter by Supplier",
            description: "Filter down to items sourced from a specific vendor to simplify purchasing workflows.",
            side: "bottom",
            align: "start",
          },
        },
        {
          element: "#stock-flags-filter",
          popover: {
            title: "🏷️ Stock Flags",
            description: "Use stock flags to spot low stock or reorder candidates quickly.",
            side: "top",
            align: "center",
          },
        },
        {
          element: "#apply-filters-btn",
          popover: {
            title: "🚀 Submit Search",
            description: "Apply your search and filters to retrieve matching items.",
            side: "top",
            align: "center",
          },
        },
        {
          element: "#inventory-results-section",
          popover: {
            title: "✨ View Results",
            description: "Results show SKU, location, category, and stock. Low-stock items are highlighted so you can act fast.",
            side: "top",
            align: "center",
          },
        },
      ],
    })

    driverRef.current.drive()
  }

  const startGlossaryHighlight = () => {
    if (driverRef.current) driverRef.current.destroy()

    driverRef.current = driver({ animate: true })
    driverRef.current.highlight({
      element: "#rules-section",
      popover: {
        title: "🏷️ Label Rules",
        description:
          "Add lightweight keyword → label rules for predictable classifications (great for quick prototypes and demos).",
        side: "top",
        align: "center",
        showButtons: ["close"],
      },
    })
  }

  const startSkippableTour = () => {
    if (driverRef.current) driverRef.current.destroy()

    driverRef.current = driver({
      onCloseClick: () => {
        setShowSkipOption(false)
        localStorage.setItem("driver-tour-skipped", "true")
        driverRef.current?.destroy()
      },
      onPopoverRender: (popover) => {
        const skipBtn = document.createElement("button")
        skipBtn.innerText = "Skip Tour Forever"
        skipBtn.className = "driver-skip-btn"
        skipBtn.onclick = () => {
          setShowSkipOption(false)
          localStorage.setItem("driver-tour-skipped", "true")
          driverRef.current?.destroy()
        }
        popover.footerButtons.appendChild(skipBtn)
      },
      steps: [
        {
          element: "#classifier-tool",
          popover: {
            title: "🏷️ Text Classifier",
            description: "This is your main classification workspace. Returning users can skip this tour at any time!",
            side: "top",
            align: "center",
          },
        },
        {
          element: "#model-selector",
          popover: {
            title: "🧠 Model Selection",
            description: "Pick a demo model mode. In a real app, this could map to different prompts or deployed models.",
            side: "bottom",
            align: "center",
          },
        },
        {
          element: "#classify-btn",
          popover: {
            title: "✨ Classify",
            description: "Run classification and view the predicted label and confidence.",
            side: "top",
            align: "center",
          },
        },
      ],
    })

    driverRef.current.drive()
  }

  const updateTodoProgress = (index: number) => {
    setTodoProgress((prev) => {
      const newProgress = [...prev]
      newProgress[index] = true
      return newProgress
    })
  }

  const startTodoOnboarding = () => {
    if (driverRef.current) driverRef.current.destroy()

    const todoSteps = [
      { title: "Select a Model", element: "#model-selector", desc: "Choose a demo model mode" },
      { title: "Enter Text", element: "#text-input", desc: "Type or paste text to classify" },
      { title: "Add a Rule", element: "#add-rule-form", desc: "Add a keyword → label rule" },
      { title: "Run Classification", element: "#classify-btn", desc: "Execute classification and review the label" },
    ]

    driverRef.current = driver({
      progressText: "Goal {{current}} of {{total}}",
      nextBtnText: "Mark Complete →",
      prevBtnText: "← Previous",
      doneBtnText: "All Goals Complete! 🎉",
      onHighlighted: (_element, _step, options) => {
        const currentIndex = options.state.activeIndex ?? 0
        updateTodoProgress(currentIndex)
      },
      steps: todoSteps.map((step, index) => ({
        element: step.element,
        popover: {
          title: `Goal ${index + 1}: ${step.title}`,
          description: `<div class="todo-step"><span class="todo-checkbox">☐</span> ${step.desc}</div>`,
          side: "bottom" as const,
          align: "center" as const,
        },
      })),
    })

    driverRef.current.drive()
  }

  const startAsyncTour = () => {
    if (driverRef.current) driverRef.current.destroy()

    driverRef.current = driver({
      showProgress: true,
      steps: [
        {
          element: "#total-items-card",
          popover: {
            title: "📈 Inventory Metrics",
            description: "Track catalog size and inventory health at a glance.",
            side: "right",
            align: "start",
          },
        },
      ],
    })

    driverRef.current.drive()
  }

  const completedGoals = todoProgress.filter(Boolean).length

  return (
    <div className="space-y-6">
      <Card className="border-2 border-primary/30 from-primary/5 to-transparent">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Route className="h-5 w-5 text-primary" />
            Driver.js Tour Controls
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
            <Card className="border-dashed">
              <CardContent className="p-4">
                <div className="mb-2 flex items-center gap-2">
                  <Target className="h-4 w-4 text-primary" />
                  <span className="font-medium text-sm">End-to-End Tour</span>
                </div>
                <p className="mb-3 text-xs text-muted-foreground">
                  Complete inventory walkthrough with multi-step guidance
                </p>
                <Badge className="mb-2 w-full justify-center bg-green-500 text-white">
                  <Check className="mr-1 h-3 w-3" /> Supported
                </Badge>
                <Button
                  onClick={startDocumentSearchTour}
                  size="sm"
                  className="w-full"
                >
                  <Play className="mr-1 h-3 w-3" /> Start Tour
                </Button>
              </CardContent>
            </Card>

            <Card className="border-dashed">
              <CardContent className="p-4">
                <div className="mb-2 flex items-center gap-2">
                  <Zap className="h-4 w-4 text-primary" />
                  <span className="font-medium text-sm">One-Off Highlight</span>
                </div>
                <p className="mb-3 text-xs text-muted-foreground">
                  Single element highlight for glossary feature
                </p>
                <Badge className="mb-2 w-full justify-center bg-green-500 text-white">
                  <Check className="mr-1 h-3 w-3" /> Supported
                </Badge>
                <Button
                  onClick={startGlossaryHighlight}
                  size="sm"
                  className="w-full"
                >
                  <Sparkles className="mr-1 h-3 w-3" /> Highlight
                </Button>
              </CardContent>
            </Card>

            <Card className="border-dashed">
              <CardContent className="p-4">
                <div className="mb-2 flex items-center gap-2">
                  <SkipForward className="h-4 w-4 text-primary" />
                  <span className="font-medium text-sm">Skip Capability</span>
                </div>
                <p className="mb-3 text-xs text-muted-foreground">
                  Tour with skip button for returning users
                </p>
                <Badge className="mb-2 w-full justify-center bg-green-500 text-white">
                  <Check className="mr-1 h-3 w-3" /> Supported
                </Badge>
                <Button
                  onClick={startSkippableTour}
                  size="sm"
                  className="w-full"
                  disabled={!showSkipOption}
                >
                  <SkipForward className="mr-1 h-3 w-3" />
                  {showSkipOption ? "Start Tour" : "Skipped"}
                </Button>
              </CardContent>
            </Card>

            <Card className="border-dashed">
              <CardContent className="p-4">
                <div className="mb-2 flex items-center gap-2">
                  <ListTodo className="h-4 w-4 text-primary" />
                  <span className="font-medium text-sm">Todo Onboarding</span>
                </div>
                <p className="mb-3 text-xs text-muted-foreground">
                  Goal-based onboarding with progress tracking
                </p>
                <Badge className="mb-2 w-full justify-center bg-green-500 text-white">
                  <Check className="mr-1 h-3 w-3" /> Supported
                </Badge>
                <div className="mb-2 text-center text-xs text-muted-foreground">
                  Goals: {completedGoals}/4
                </div>
                <Button
                  onClick={startTodoOnboarding}
                  size="sm"
                  className="w-full"
                >
                  <ListTodo className="mr-1 h-3 w-3" /> Start Goals
                </Button>
              </CardContent>
            </Card>

            <Card className="border-dashed">
              <CardContent className="p-4">
                <div className="mb-2 flex items-center gap-2">
                  <Info className="h-4 w-4 text-primary" />
                  <span className="font-medium text-sm">Other Actions</span>
                </div>
                <p className="mb-3 text-xs text-muted-foreground">
                  Analytics sidebar spotlight tour
                </p>
                <Badge className="mb-2 w-full justify-center bg-green-500 text-white">
                  <Check className="mr-1 h-3 w-3" /> Supported
                </Badge>
                <Button
                  onClick={startAsyncTour}
                  size="sm"
                  className="w-full"
                >
                  <Sparkles className="mr-1 h-3 w-3" /> Analytics Tour
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="mt-4 rounded-lg bg-muted/50 p-4">
            <h4 className="mb-2 font-medium text-sm">Driver.js Capabilities Summary</h4>
            <div className="grid grid-cols-2 gap-2 text-xs lg:grid-cols-5">
              <div className="flex items-center gap-1">
                <Check className="h-3 w-3 text-green-500" />
                <span>Multi-step tours</span>
              </div>
              <div className="flex items-center gap-1">
                <Check className="h-3 w-3 text-green-500" />
                <span>Single highlights</span>
              </div>
              <div className="flex items-center gap-1">
                <Check className="h-3 w-3 text-green-500" />
                <span>Skip/dismiss</span>
              </div>
              <div className="flex items-center gap-1">
                <Check className="h-3 w-3 text-green-500" />
                <span>Custom callbacks</span>
              </div>
              <div className="flex items-center gap-1">
                <Check className="h-3 w-3 text-green-500" />
                <span>Progress tracking</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <TranslationTool />
      <DocumentSearch />
    </div>
  )
}
