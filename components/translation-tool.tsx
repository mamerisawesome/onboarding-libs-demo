"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Plus, Trash2, Tags } from "lucide-react"

interface Rule {
  id: string
  keyword: string
  label: string
}

export function TranslationTool() {
  const [model, setModel] = useState("zero-shot")
  const [text, setText] = useState("")
  const [prediction, setPrediction] = useState<{ label: string; confidence: number } | null>(null)
  const [rules, setRules] = useState<Rule[]>([
    { id: "1", keyword: "refund", label: "Billing" },
    { id: "2", keyword: "password", label: "Account" },
    { id: "3", keyword: "broken", label: "Bug Report" },
  ])
  const [newKeyword, setNewKeyword] = useState("")
  const [newLabel, setNewLabel] = useState("")

  const handleClassify = () => {
    const trimmed = text.trim()
    if (!trimmed) {
      setPrediction({ label: "—", confidence: 0 })
      return
    }

    const matchedRule = rules.find((r) => trimmed.toLowerCase().includes(r.keyword.toLowerCase()))
    if (matchedRule) {
      setPrediction({ label: matchedRule.label, confidence: 0.93 })
      return
    }

    // Simple heuristic fallback (demo only)
    const lower = trimmed.toLowerCase()
    if (/(invoice|charge|billing|payment)/.test(lower)) {
      setPrediction({ label: "Billing", confidence: 0.72 })
      return
    }
    if (/(bug|error|crash|broken)/.test(lower)) {
      setPrediction({ label: "Bug Report", confidence: 0.75 })
      return
    }
    if (/(how do i|help|can you|question)/.test(lower)) {
      setPrediction({ label: "Support", confidence: 0.68 })
      return
    }

    setPrediction({ label: "General", confidence: 0.6 })
  }

  const addRule = () => {
    if (newKeyword.trim() && newLabel.trim()) {
      setRules([
        ...rules,
        { id: Date.now().toString(), keyword: newKeyword.trim(), label: newLabel.trim() },
      ])
      setNewKeyword("")
      setNewLabel("")
    }
  }

  const removeRule = (id: string) => {
    setRules(rules.filter((r) => r.id !== id))
  }

  return (
    <Card className="border-2 mt-5" id="classifier-tool">
      <CardHeader className="border-b">
        <CardTitle className="flex items-center gap-2 text-primary">
          <Tags className="h-5 w-5" />
          Text Classifier
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        {/* Model Selection */}
        <div className="mb-6 flex items-end gap-4" id="model-selector">
          <div className="flex-1">
            <Label className="mb-2 block text-sm font-medium">Model</Label>
            <Select value={model} onValueChange={setModel}>
              <SelectTrigger id="model-select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="zero-shot">Zero-shot</SelectItem>
                <SelectItem value="rules-first">Rules-first</SelectItem>
                <SelectItem value="tiny-bert">TinyBERT (demo)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="w-56">
            <Label className="mb-2 block text-sm font-medium">Prediction</Label>
            <div
              className="flex h-10 items-center justify-between rounded-md border px-3"
              id="prediction-output"
            >
              <span className="font-medium text-sm">{prediction?.label ?? "—"}</span>
              <span className="text-xs text-muted-foreground">
                {prediction ? `${Math.round(prediction.confidence * 100)}%` : ""}
              </span>
            </div>
          </div>
        </div>

        {/* Input */}
        <div className="mb-4" id="text-input-section">
          <Label className="mb-2 block text-sm font-medium">Text</Label>
          <Textarea
            placeholder="Paste a support ticket, review, or message to classify…"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="min-h-[150px] resize-none"
            id="text-input"
          />
        </div>

        <Button onClick={handleClassify} className="mb-8 w-full" id="classify-btn">
          Classify
        </Button>

        {/* Rules Section */}
        <Card className="border-dashed" id="rules-section">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Tags className="h-4 w-4" />
              Label Rules
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4 flex gap-2" id="add-rule-form">
              <Input
                placeholder="Keyword (e.g. refund)"
                value={newKeyword}
                onChange={(e) => setNewKeyword(e.target.value)}
                className="flex-1"
                id="rule-keyword-input"
              />
              <Input
                placeholder="Label (e.g. Billing)"
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                className="flex-1"
                id="rule-label-input"
              />
              <Button onClick={addRule} size="icon" variant="secondary" id="add-rule-btn">
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-2" id="rules-list">
              {rules.map((rule) => (
                <div
                  key={rule.id}
                  className="flex items-center justify-between rounded-lg bg-muted/50 p-2"
                >
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{rule.keyword}</Badge>
                    <Badge variant="secondary">{rule.label}</Badge>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    onClick={() => removeRule(rule.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  )
}
