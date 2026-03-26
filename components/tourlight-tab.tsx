"use client"

import "react-tourlight/styles.css"

import { useCallback, useEffect, useState } from "react"
import { SpotlightTour, useSpotlight } from "react-tourlight"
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
  X,
  Target,
  Info,
  Sun,
} from "lucide-react"

const INVENTORY_TOUR_STEPS = [
  {
    target: "#inventory-system",
    title: "Inventory System",
    content: "Welcome to the Inventory System demo! Use it to find SKUs, filter stock status, and spot low-inventory risks fast.",
    placement: "top" as const,
  },
  {
    target: "#inventory-analytics-sidebar",
    title: "Analytics Dashboard",
    content: "This sidebar summarizes inventory health at a glance: total items and low-stock counts.",
    placement: "right" as const,
  },
  {
    target: "#inventory-search-input",
    title: "Search by SKU or Name",
    content: "Start here. Search across item names and SKUs to find exactly what you need.",
    placement: "bottom" as const,
  },
  {
    target: "#inventory-filters-section",
    title: "Filters",
    content: "Narrow results by category, supplier, and stock flags. Combine filters for precise queries.",
    placement: "top" as const,
  },
  {
    target: "#category-filter",
    title: "Filter by Category",
    content: "Quickly focus on a slice of your catalog, like Peripherals or Shipping supplies.",
    placement: "bottom" as const,
  },
  {
    target: "#supplier-filter",
    title: "Filter by Supplier",
    content: "Filter down to items sourced from a specific vendor to simplify purchasing workflows.",
    placement: "bottom" as const,
  },
  {
    target: "#stock-flags-filter",
    title: "Stock Flags",
    content: "Use stock flags to spot low stock or reorder candidates quickly.",
    placement: "top" as const,
  },
  {
    target: "#apply-filters-btn",
    title: "Run Search",
    content: "Apply your search and filters to retrieve matching items.",
    placement: "top" as const,
  },
  {
    target: "#inventory-results-section",
    title: "View Results",
    content: "Results show SKU, location, category, and stock. Low-stock items are highlighted so you can act fast.",
    placement: "top" as const,
  },
]

const RULES_HIGHLIGHT_STEPS = [
  {
    target: "#rules-section",
    title: "Label Rules",
    content: "Add lightweight keyword → label rules for predictable classifications (great for quick prototypes and demos).",
    placement: "top" as const,
  },
]

const CLASSIFIER_SKIPPABLE_STEPS = [
  {
    target: "#classifier-tool",
    title: "Text Classifier",
    content: "This is your main classification workspace. Returning users can skip this tour!",
    placement: "top" as const,
  },
  {
    target: "#model-selector",
    title: "Model Selection",
    content: "Pick a demo model mode. In a real app, this could map to different prompts or deployed models.",
    placement: "bottom" as const,
  },
  {
    target: "#classify-btn",
    title: "Classify",
    content: "Run classification and view the predicted label and confidence.",
    placement: "top" as const,
  },
]

const TODO_STEPS = [
  {
    target: "#model-selector",
    title: "Goal 1: Select a Model",
    content: "Choose a model mode to get started.",
    placement: "bottom" as const,
  },
  {
    target: "#text-input",
    title: "Goal 2: Enter Text",
    content: "Type or paste the text you want to classify.",
    placement: "bottom" as const,
  },
  {
    target: "#add-rule-form",
    title: "Goal 3: Add a Rule",
    content: "Add a keyword → label rule to make classifications more predictable.",
    placement: "top" as const,
  },
  {
    target: "#classify-btn",
    title: "Goal 4: Run Classification",
    content: "Execute classification and review the predicted label.",
    placement: "top" as const,
  },
]

const ANALYTICS_STEPS = [
  {
    target: "#total-items-card",
    title: "Inventory Metrics",
    content: "Track catalog size and inventory health at a glance.",
    placement: "right" as const,
  },
]


export function TourlightContent() {
  const { start, stop, isActive, activeTourId, currentStep, totalSteps } = useSpotlight()
  const [todoProgress, setTodoProgress] = useState<boolean[]>([false, false, false, false])
  const [hasSkipped, setHasSkipped] = useState(false)
  const [activeTour, setActiveTour] = useState<string | null>(null)

  useEffect(() => {
    setHasSkipped(localStorage.getItem("tourlight-skipped") === "true")
  }, [])

  useEffect(() => {
    if (!isActive || activeTourId !== "todo-tour") return

    if (typeof currentStep !== "number") return

    setTodoProgress((prev) => {
      if (currentStep < 0 || currentStep >= prev.length) return prev
      if (prev[currentStep]) return prev
      const next = [...prev]
      next[currentStep] = true
      return next
    })
  }, [activeTourId, currentStep, isActive])

  const handleStartTour = useCallback((tourId: string) => {
    ;(document.activeElement as HTMLElement | null)?.blur?.()
    setActiveTour(tourId)
    requestAnimationFrame(() => start(tourId))
  }, [start])

  const handleSkip = useCallback(() => {
    setHasSkipped(true)
    stop()
    localStorage.setItem("tourlight-skipped", "true")
  }, [stop])

  const handleTodoComplete = useCallback(() => {
    setTodoProgress([true, true, true, true])
    setActiveTour(null)
    stop()
  }, [stop])

  const handleTourComplete = useCallback(() => {
    setActiveTour(null)
    stop()
  }, [stop])

  const completedGoals = todoProgress.filter(Boolean).length

  return (
    <div className="space-y-6">
      <SpotlightTour id="inventory-tour" steps={INVENTORY_TOUR_STEPS} onComplete={handleTourComplete} />
      <SpotlightTour id="rules-highlight" steps={RULES_HIGHLIGHT_STEPS} onComplete={handleTourComplete} />
      <SpotlightTour id="skippable-tour" steps={CLASSIFIER_SKIPPABLE_STEPS} onComplete={handleTourComplete} />
      <SpotlightTour id="todo-tour" steps={TODO_STEPS} onComplete={handleTodoComplete} />
      <SpotlightTour id="analytics-tour" steps={ANALYTICS_STEPS} onComplete={handleTourComplete} />

      <Card className="border-2 border-primary/30 from-primary/5 to-transparent">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sun className="h-5 w-5 text-primary" />
            React Tourlight Controls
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
                  onClick={() => handleStartTour("inventory-tour")}
                  size="sm"
                  className="w-full"
                  disabled={isActive}
                >
                  <Play className="mr-1 h-3 w-3" />
                  Start Tour
                </Button>
              </CardContent>
            </Card>

            <Card className="border-dashed">
              <CardContent className="p-4">
                <div className="mb-2 flex items-center gap-2">
                  <Zap className="h-4 w-4 text-primary" />
                  <span className="font-medium text-sm">One‑Off Highlight</span>
                </div>
                <p className="mb-3 text-xs text-muted-foreground">Single element highlight for label rules</p>
                <Badge className="mb-2 w-full justify-center bg-green-500 text-white">
                  <Check className="mr-1 h-3 w-3" /> Supported
                </Badge>
                <Button
                  onClick={() => handleStartTour("rules-highlight")}
                  size="sm"
                  className="w-full"
                  disabled={isActive}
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
                <p className="mb-3 text-xs text-muted-foreground">Tour with close/skip for returning users</p>
                <Badge className="mb-2 w-full justify-center bg-green-500 text-white">
                  <Check className="mr-1 h-3 w-3" /> Supported
                </Badge>
                <Button
                  onClick={() => handleStartTour("skippable-tour")}
                  size="sm"
                  className="w-full"
                  disabled={isActive || hasSkipped}
                >
                  <SkipForward className="mr-1 h-3 w-3" />
                  {hasSkipped ? "Skipped" : "Start Tour"}
                </Button>
                {activeTour === "skippable-tour" && isActive && (
                  <Button
                    onClick={handleSkip}
                    variant="destructive"
                    size="sm"
                    className="mt-2 w-full"
                  >
                    Skip Forever
                  </Button>
                )}
              </CardContent>
            </Card>

            <Card className="border-dashed">
              <CardContent className="p-4">
                <div className="mb-2 flex items-center gap-2">
                  <ListTodo className="h-4 w-4 text-primary" />
                  <span className="font-medium text-sm">Todo Onboarding</span>
                </div>
                <p className="mb-3 text-xs text-muted-foreground">Goal‑based onboarding with step tracking</p>
                <Badge className="mb-2 w-full justify-center bg-green-500 text-white">
                  <Check className="mr-1 h-3 w-3" /> Supported
                </Badge>
                <div className="mb-2 text-center text-xs text-muted-foreground">
                  Goals: {completedGoals}/4
                </div>
                <Button
                  onClick={() => handleStartTour("todo-tour")}
                  size="sm"
                  className="w-full"
                  disabled={isActive}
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
                <p className="mb-3 text-xs text-muted-foreground">Analytics sidebar spotlight tour</p>
                <Badge className="mb-2 w-full justify-center bg-green-500 text-white">
                  <Check className="mr-1 h-3 w-3" /> Supported
                </Badge>
                <Button
                  onClick={() => handleStartTour("analytics-tour")}
                  size="sm"
                  className="w-full"
                  disabled={isActive}
                >
                  <Sparkles className="mr-1 h-3 w-3" /> Analytics Tour
                </Button>
              </CardContent>
            </Card>
          </div>

          {isActive && (
            <div className="mt-4 flex items-center justify-between rounded-lg bg-primary/10 p-3">
              <span className="text-sm font-medium">
                Tour Active: Step {(currentStep ?? 0) + 1} of {totalSteps}
              </span>
              <Button variant="outline" size="sm" onClick={stop}>
                <X className="mr-1 h-3 w-3" /> Exit Tour
              </Button>
            </div>
          )}

          <div className="mt-4 rounded-lg bg-muted/50 p-4">
            <h4 className="mb-2 font-medium text-sm">React Tourlight Capabilities Summary</h4>
            <div className="grid grid-cols-2 gap-2 text-xs lg:grid-cols-5">
              <div className="flex items-center gap-1">
                <Check className="h-3 w-3 text-green-500" />
                <span>Multi‑step tours</span>
              </div>
              <div className="flex items-center gap-1">
                <Check className="h-3 w-3 text-green-500" />
                <span>Single highlights</span>
              </div>
              <div className="flex items-center gap-1">
                <Check className="h-3 w-3 text-green-500" />
                <span>Skip/close support</span>
              </div>
              <div className="flex items-center gap-1">
                <Check className="h-3 w-3 text-green-500" />
                <span>Step callbacks</span>
              </div>
              <div className="flex items-center gap-1">
                <Check className="h-3 w-3 text-green-500" />
                <span>Focus trap/a11y</span>
              </div>
            </div>
          </div>

          <TranslationTool />
          <DocumentSearch />
        </CardContent>
      </Card>
    </div>
  )
}

export function TourlightTab() {
  return (
    <TourlightContent />
  )
}
