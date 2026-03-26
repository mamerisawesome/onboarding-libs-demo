"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { DriverTab } from "@/components/driver-tab"
import { TourlightTab } from "@/components/tourlight-tab"
import { Car, Sun, Check, X, Minus } from "lucide-react"
import { SpotlightProvider } from "react-tourlight"

export default function OnboardingShowcase() {
  return (
    <main className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-bold tracking-tight text-foreground">
            Onboarding Library Showcase
          </h1>
          <p className="text-lg text-muted-foreground">
            Comparing Driver.js and React Tourlight for user onboarding experiences
          </p>
        </div>

        {/* Comparison Table */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <h2 className="mb-4 text-lg font-semibold">Feature Comparison</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="pb-3 text-left font-medium">Capability</th>
                    <th className="pb-3 text-center font-medium">
                      <div className="flex items-center justify-center gap-2">
                        <Car className="h-4 w-4" />
                        Driver.js
                      </div>
                    </th>
                    <th className="pb-3 text-center font-medium">
                      <div className="flex items-center justify-center gap-2">
                        <Sun className="h-4 w-4" />
                        React Tourlight
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <tr>
                    <td className="py-3">
                      <div className="font-medium">End-to-End Document Search Tour</div>
                      <div className="text-xs text-muted-foreground">
                        Multi-step tour through filters, search, and submit
                      </div>
                    </td>
                    <td className="py-3 text-center">
                      <Badge className="bg-green-500 text-white">
                        <Check className="mr-1 h-3 w-3" /> Full Support
                      </Badge>
                    </td>
                    <td className="py-3 text-center">
                      <Badge className="bg-green-500 text-white">
                        <Check className="mr-1 h-3 w-3" /> Full Support
                      </Badge>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3">
                      <div className="font-medium">One-Off Glossary Highlight</div>
                      <div className="text-xs text-muted-foreground">
                        Single element highlight for feature introduction
                      </div>
                    </td>
                    <td className="py-3 text-center">
                      <Badge className="bg-green-500 text-white">
                        <Check className="mr-1 h-3 w-3" /> Full Support
                      </Badge>
                    </td>
                    <td className="py-3 text-center">
                      <Badge className="bg-green-500 text-white">
                        <Check className="mr-1 h-3 w-3" /> Full Support
                      </Badge>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3">
                      <div className="font-medium">Skip Capability</div>
                      <div className="text-xs text-muted-foreground">
                        Allow returning users to skip onboarding
                      </div>
                    </td>
                    <td className="py-3 text-center">
                      <Badge className="bg-green-500 text-white">
                        <Check className="mr-1 h-3 w-3" /> Full Support
                      </Badge>
                    </td>
                    <td className="py-3 text-center">
                      <Badge className="bg-green-500 text-white">
                        <Check className="mr-1 h-3 w-3" /> Full Support
                      </Badge>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3">
                      <div className="font-medium">Todo-Style Onboarding</div>
                      <div className="text-xs text-muted-foreground">
                        Goal-based progress tracking with completion state
                      </div>
                    </td>
                    <td className="py-3 text-center">
                      <Badge className="bg-green-500 text-white">
                        <Check className="mr-1 h-3 w-3" /> Via Callbacks
                      </Badge>
                    </td>
                    <td className="py-3 text-center">
                      <Badge className="bg-green-500 text-white">
                        <Check className="mr-1 h-3 w-3" /> Via onStepChange
                      </Badge>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3">
                      <div className="font-medium">Other Actions</div>
                      <div className="text-xs text-muted-foreground">
                        Analytics sidebar tour, async element handling
                      </div>
                    </td>
                    <td className="py-3 text-center">
                      <Badge className="bg-green-500 text-white">
                        <Check className="mr-1 h-3 w-3" /> Full Support
                      </Badge>
                    </td>
                    <td className="py-3 text-center">
                      <Badge className="bg-green-500 text-white">
                        <Check className="mr-1 h-3 w-3" /> Full Support
                      </Badge>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 font-medium">React 19 Compatible</td>
                    <td className="py-3 text-center">
                      <Badge variant="outline" className="border-yellow-500 text-yellow-600">
                        <Minus className="mr-1 h-3 w-3" /> Vanilla JS
                      </Badge>
                    </td>
                    <td className="py-3 text-center">
                      <Badge className="bg-green-500 text-white">
                        <Check className="mr-1 h-3 w-3" /> Native React
                      </Badge>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 font-medium">Focus Trap / WCAG 2.1 AA</td>
                    <td className="py-3 text-center">
                      <Badge variant="outline" className="border-yellow-500 text-yellow-600">
                        <Minus className="mr-1 h-3 w-3" /> Limited
                      </Badge>
                    </td>
                    <td className="py-3 text-center">
                      <Badge className="bg-green-500 text-white">
                        <Check className="mr-1 h-3 w-3" /> Full Support
                      </Badge>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 font-medium">Bundle Size</td>
                    <td className="py-3 text-center">
                      <Badge variant="secondary">~5KB gzip</Badge>
                    </td>
                    <td className="py-3 text-center">
                      <Badge variant="secondary">~5KB gzip</Badge>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 font-medium">Dependencies</td>
                    <td className="py-3 text-center">
                      <Badge variant="secondary">0</Badge>
                    </td>
                    <td className="py-3 text-center">
                      <Badge variant="secondary">0 (Floating UI optional)</Badge>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="driver" className="w-full">
          <TabsList className="mb-6 grid w-full grid-cols-2">
            <TabsTrigger value="driver" className="flex items-center gap-2">
              <Car className="h-4 w-4" />
              Driver.js
            </TabsTrigger>
            <TabsTrigger value="tourlight" className="flex items-center gap-2">
              <Sun className="h-4 w-4" />
              React Tourlight
            </TabsTrigger>
          </TabsList>

          <TabsContent value="driver">
            <DriverTab />
          </TabsContent>

          <TabsContent value="tourlight">
          <SpotlightProvider>
            <TourlightTab />
          </SpotlightProvider>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
