"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Search,
  Package,
  MapPin,
  Filter,
  BarChart3,
  Boxes,
} from "lucide-react"

interface InventoryItem {
  id: string
  sku: string
  name: string
  category: string
  location: string
  supplier: string
  stock: number
  reorderPoint: number
}

const mockItems: InventoryItem[] = [
  { id: "1", sku: "CBL-USBC-1M", name: "USB‑C Cable (1m)", category: "Accessories", location: "Aisle A · Bin 3", supplier: "CableCo", stock: 42, reorderPoint: 10 },
  { id: "2", sku: "MSE-ERG-01", name: "Ergonomic Mouse", category: "Peripherals", location: "Aisle C · Bin 1", supplier: "PeriphWorks", stock: 8, reorderPoint: 12 },
  { id: "3", sku: "KBD-MECH-87", name: "Mechanical Keyboard (TKL)", category: "Peripherals", location: "Aisle C · Bin 2", supplier: "KeyForge", stock: 15, reorderPoint: 8 },
  { id: "4", sku: "STK-LBL-4X6", name: "Shipping Labels (4×6)", category: "Shipping", location: "Aisle D · Shelf 4", supplier: "ShipRight", stock: 4, reorderPoint: 20 },
  { id: "5", sku: "PKG-BOX-SM", name: "Small Mailer Box", category: "Shipping", location: "Aisle D · Shelf 1", supplier: "BoxedIn", stock: 120, reorderPoint: 50 },
]

export function DocumentSearch() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedSupplier, setSelectedSupplier] = useState("all")
  const [selectedFlags, setSelectedFlags] = useState<string[]>([])
  const [searchResults, setSearchResults] = useState<InventoryItem[]>([])
  const [hasSearched, setHasSearched] = useState(false)

  const allFlags = ["Low stock", "Reorder needed", "In stock"]

  const handleFlagToggle = (flag: string) => {
    setSelectedFlags((prev) =>
      prev.includes(flag) ? prev.filter((t) => t !== flag) : [...prev, flag]
    )
  }

  const handleSearch = () => {
    let results = [...mockItems]

    if (searchQuery) {
      results = results.filter((item) =>
        `${item.name} ${item.sku}`.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    if (selectedCategory !== "all") {
      results = results.filter((item) => item.category === selectedCategory)
    }

    if (selectedSupplier !== "all") {
      results = results.filter((item) => item.supplier === selectedSupplier)
    }

    if (selectedFlags.length > 0) {
      results = results.filter((item) => {
        const isLow = item.stock <= item.reorderPoint
        const isInStock = item.stock > 0
        const matches = new Set<string>()
        if (isLow) {
          matches.add("Low stock")
          matches.add("Reorder needed")
        }
        if (isInStock) matches.add("In stock")
        return selectedFlags.some((flag) => matches.has(flag))
      })
    }

    setSearchResults(results)
    setHasSearched(true)
  }

  const resetFilters = () => {
    setSearchQuery("")
    setSelectedCategory("all")
    setSelectedSupplier("all")
    setSelectedFlags([])
    setSearchResults([])
    setHasSearched(false)
  }

  const totalItems = mockItems.length
  const lowStockCount = mockItems.filter((i) => i.stock <= i.reorderPoint).length

  return (
    <Card className="border-2 mt-5" id="inventory-system">
      <CardHeader className="border-b">
        <CardTitle className="flex items-center gap-2 text-primary">
          <Boxes className="h-5 w-5" />
          Inventory System
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="flex">
          <div className="w-64 border-r bg-muted/20 p-4" id="inventory-analytics-sidebar">
            <h3 className="mb-4 flex items-center gap-2 font-semibold text-sm">
              <BarChart3 className="h-4 w-4" />
              Analytics Dashboard
            </h3>

            <Card className="mb-4" id="total-items-card">
              <CardContent className="p-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Total Items</span>
                  <Package className="h-4 w-4 text-primary" />
                </div>
                <p className="text-2xl font-bold text-primary">{totalItems}</p>
              </CardContent>
            </Card>

            <Card className="mb-4" id="low-stock-card">
              <CardContent className="p-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Low Stock</span>
                  <Badge variant="secondary">{lowStockCount}</Badge>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">Items at/below reorder point</p>
              </CardContent>
            </Card>
          </div>

          <div className="flex-1 p-6">
            <div className="mb-6" id="inventory-search-section">
              <Label className="mb-2 block text-sm font-medium">Search Inventory</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by item name or SKU..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  id="inventory-search-input"
                />
              </div>
            </div>

            <div className="mb-6 rounded-lg border p-4" id="inventory-filters-section">
              <h3 className="mb-4 flex items-center gap-2 font-medium text-sm">
                <Filter className="h-4 w-4" />
                Filters
              </h3>

              <div className="mb-4 grid grid-cols-2 gap-4">
                <div id="category-filter">
                  <Label className="mb-2 block text-sm">Category</Label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger id="category-filter-select">
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="Accessories">Accessories</SelectItem>
                      <SelectItem value="Peripherals">Peripherals</SelectItem>
                      <SelectItem value="Shipping">Shipping</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div id="supplier-filter">
                  <Label className="mb-2 block text-sm">Supplier</Label>
                  <Select value={selectedSupplier} onValueChange={setSelectedSupplier}>
                    <SelectTrigger id="supplier-filter-select">
                      <SelectValue placeholder="All Suppliers" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Suppliers</SelectItem>
                      <SelectItem value="CableCo">CableCo</SelectItem>
                      <SelectItem value="PeriphWorks">PeriphWorks</SelectItem>
                      <SelectItem value="KeyForge">KeyForge</SelectItem>
                      <SelectItem value="ShipRight">ShipRight</SelectItem>
                      <SelectItem value="BoxedIn">BoxedIn</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div id="stock-flags-filter">
                <Label className="mb-2 block text-sm">Stock Flags</Label>
                <div className="flex flex-wrap gap-2">
                  {allFlags.map((flag) => (
                    <div key={flag} className="flex items-center gap-1.5">
                      <Checkbox
                        id={`flag-${flag}`}
                        checked={selectedFlags.includes(flag)}
                        onCheckedChange={() => handleFlagToggle(flag)}
                      />
                      <label
                        htmlFor={`flag-${flag}`}
                        className="cursor-pointer text-sm"
                      >
                        {flag}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mb-6 flex gap-2" id="inventory-actions">
              <Button onClick={handleSearch} className="flex-1" id="apply-filters-btn">
                <Search className="mr-2 h-4 w-4" />
                Find Items
              </Button>
              <Button variant="outline" onClick={resetFilters} id="reset-filters-btn">
                Reset
              </Button>
            </div>

            <div id="inventory-results-section">
              {hasSearched && (
                <>
                  <h3 className="mb-3 text-sm font-medium">
                    Found {searchResults.length} item{searchResults.length !== 1 ? "s" : ""}
                  </h3>
                  <div className="space-y-2">
                    {searchResults.map((item) => (
                      <Card key={item.id} className="hover:border-primary/50 transition-colors">
                        <CardContent className="flex items-center justify-between p-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                              <Package className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-medium">{item.name}</p>
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <Badge variant="outline" className="text-xs">
                                  {item.sku}
                                </Badge>
                                <MapPin className="h-3 w-3" />
                                {item.location}
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-1">
                            <Badge variant="secondary" className="text-xs">
                              {item.category}
                            </Badge>
                            <Badge
                              variant={item.stock <= item.reorderPoint ? "destructive" : "outline"}
                              className="text-xs"
                            >
                              Stock: {item.stock}
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                    {searchResults.length === 0 && (
                      <Card>
                        <CardContent className="p-8 text-center text-muted-foreground">
                          No items found matching your criteria.
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
