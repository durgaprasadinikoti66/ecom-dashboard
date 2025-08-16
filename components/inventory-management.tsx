"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Package,
  Warehouse,
  Search,
  Filter,
  MoreHorizontal,
  Plus,
  RefreshCw,
  Download,
  Upload,
  History,
  MapPin,
} from "lucide-react"
import { StockAdjustmentDialog } from "@/components/stock-adjustment-dialog"
import { Progress } from "@/components/ui/progress"

const inventoryStats = [
  {
    name: "Total Stock Value",
    value: "$234,567",
    change: "+5.2%",
    changeType: "increase",
    icon: Package,
  },
  {
    name: "Low Stock Items",
    value: "23",
    change: "-12%",
    changeType: "decrease",
    icon: AlertTriangle,
  },
  {
    name: "Out of Stock",
    value: "8",
    change: "+3",
    changeType: "increase",
    icon: TrendingDown,
  },
  {
    name: "Reorder Required",
    value: "15",
    change: "-5",
    changeType: "decrease",
    icon: RefreshCw,
  },
]

const inventoryItems = [
  {
    id: "PRD-001",
    name: "Wireless Bluetooth Headphones",
    sku: "WBH-001",
    currentStock: 45,
    reservedStock: 12,
    availableStock: 33,
    reorderPoint: 20,
    maxStock: 100,
    location: "Warehouse A",
    lastUpdated: "2 min ago",
    status: "healthy",
    channels: {
      amazon: 15,
      shopify: 18,
      ebay: 12,
    },
  },
  {
    id: "PRD-002",
    name: "Organic Cotton T-Shirt",
    sku: "OCT-002",
    currentStock: 12,
    reservedStock: 8,
    availableStock: 4,
    reorderPoint: 25,
    maxStock: 150,
    location: "Warehouse B",
    lastUpdated: "5 min ago",
    status: "low",
    channels: {
      amazon: 0,
      shopify: 8,
      ebay: 4,
    },
  },
  {
    id: "PRD-003",
    name: "Stainless Steel Water Bottle",
    sku: "SSWB-003",
    currentStock: 0,
    reservedStock: 0,
    availableStock: 0,
    reorderPoint: 30,
    maxStock: 200,
    location: "Warehouse A",
    lastUpdated: "1 hour ago",
    status: "out-of-stock",
    channels: {
      amazon: 0,
      shopify: 0,
      ebay: 0,
    },
  },
  {
    id: "PRD-004",
    name: "Yoga Mat Premium",
    sku: "YMP-004",
    currentStock: 78,
    reservedStock: 15,
    availableStock: 63,
    reorderPoint: 40,
    maxStock: 120,
    location: "Warehouse C",
    lastUpdated: "3 min ago",
    status: "healthy",
    channels: {
      amazon: 25,
      shopify: 28,
      ebay: 25,
    },
  },
]

const stockMovements = [
  {
    id: "MOV-001",
    product: "Wireless Bluetooth Headphones",
    sku: "WBH-001",
    type: "sale",
    quantity: -3,
    channel: "Amazon",
    timestamp: "2 min ago",
    reference: "ORD-12345",
  },
  {
    id: "MOV-002",
    product: "Organic Cotton T-Shirt",
    sku: "OCT-002",
    type: "adjustment",
    quantity: +10,
    channel: "Manual",
    timestamp: "15 min ago",
    reference: "ADJ-001",
  },
  {
    id: "MOV-003",
    product: "Yoga Mat Premium",
    sku: "YMP-004",
    type: "restock",
    quantity: +50,
    channel: "Purchase",
    timestamp: "2 hours ago",
    reference: "PO-789",
  },
  {
    id: "MOV-004",
    product: "Stainless Steel Water Bottle",
    sku: "SSWB-003",
    type: "sale",
    quantity: -1,
    channel: "Shopify",
    timestamp: "3 hours ago",
    reference: "ORD-67890",
  },
]

export function InventoryManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [showAdjustmentDialog, setShowAdjustmentDialog] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "healthy":
        return <Badge variant="default">Healthy</Badge>
      case "low":
        return (
          <Badge variant="outline" className="text-orange-600 border-orange-600">
            Low Stock
          </Badge>
        )
      case "out-of-stock":
        return <Badge variant="destructive">Out of Stock</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  const getMovementIcon = (type: string) => {
    switch (type) {
      case "sale":
        return <TrendingDown className="h-4 w-4 text-red-500" />
      case "restock":
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case "adjustment":
        return <RefreshCw className="h-4 w-4 text-blue-500" />
      default:
        return <Package className="h-4 w-4 text-gray-500" />
    }
  }

  const getStockLevel = (current: number, max: number) => {
    return (current / max) * 100
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Inventory Management</h1>
          <p className="text-muted-foreground">Monitor stock levels and manage inventory across all channels</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="outline">
            <Upload className="h-4 w-4 mr-2" />
            Import
          </Button>
          <Button>
            <RefreshCw className="h-4 w-4 mr-2" />
            Sync Inventory
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {inventoryStats.map((stat) => (
          <Card key={stat.name}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.name}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground flex items-center">
                {stat.changeType === "increase" ? (
                  <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
                ) : (
                  <TrendingDown className="h-3 w-3 mr-1 text-red-500" />
                )}
                {stat.change} from last week
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="inventory" className="space-y-4">
        <TabsList>
          <TabsTrigger value="inventory">Inventory Levels</TabsTrigger>
          <TabsTrigger value="movements">Stock Movements</TabsTrigger>
          <TabsTrigger value="alerts">Low Stock Alerts</TabsTrigger>
        </TabsList>

        <TabsContent value="inventory" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Inventory Levels</CardTitle>
                  <CardDescription>Current stock levels across all products and channels</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-6">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 h-4 w-4 text-muted-foreground top-3" />
                  <Input
                    placeholder="Search inventory..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead>SKU</TableHead>
                      <TableHead>Current Stock</TableHead>
                      <TableHead>Available</TableHead>
                      <TableHead>Reserved</TableHead>
                      <TableHead>Stock Level</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Updated</TableHead>
                      <TableHead className="w-12"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {inventoryItems.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{item.name}</div>
                            <div className="text-sm text-muted-foreground">{item.id}</div>
                          </div>
                        </TableCell>
                        <TableCell className="font-mono text-sm">{item.sku}</TableCell>
                        <TableCell className="font-medium">{item.currentStock}</TableCell>
                        <TableCell className="text-green-600">{item.availableStock}</TableCell>
                        <TableCell className="text-orange-600">{item.reservedStock}</TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <Progress value={getStockLevel(item.currentStock, item.maxStock)} className="h-2" />
                            <div className="text-xs text-muted-foreground">
                              {item.currentStock}/{item.maxStock}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-muted-foreground" />
                            {item.location}
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(item.status)}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{item.lastUpdated}</TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                              <DropdownMenuItem
                                onClick={() => {
                                  setSelectedProduct(item.id)
                                  setShowAdjustmentDialog(true)
                                }}
                              >
                                <Plus className="mr-2 h-4 w-4" />
                                Adjust Stock
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <History className="mr-2 h-4 w-4" />
                                View History
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <RefreshCw className="mr-2 h-4 w-4" />
                                Sync Now
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem>
                                <Warehouse className="mr-2 h-4 w-4" />
                                Transfer Stock
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="movements" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Stock Movements</CardTitle>
              <CardDescription>Recent inventory changes and transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead>SKU</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Channel</TableHead>
                      <TableHead>Reference</TableHead>
                      <TableHead>Timestamp</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {stockMovements.map((movement) => (
                      <TableRow key={movement.id}>
                        <TableCell className="font-medium">{movement.product}</TableCell>
                        <TableCell className="font-mono text-sm">{movement.sku}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getMovementIcon(movement.type)}
                            <span className="capitalize">{movement.type}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className={`font-medium ${movement.quantity > 0 ? "text-green-600" : "text-red-600"}`}>
                            {movement.quantity > 0 ? "+" : ""}
                            {movement.quantity}
                          </span>
                        </TableCell>
                        <TableCell>{movement.channel}</TableCell>
                        <TableCell className="font-mono text-sm">{movement.reference}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{movement.timestamp}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Low Stock Alerts</CardTitle>
              <CardDescription>Products that need immediate attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {inventoryItems
                  .filter((item) => item.status === "low" || item.status === "out-of-stock")
                  .map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <AlertTriangle className="h-5 w-5 text-orange-500" />
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-muted-foreground">
                            Current: {item.currentStock} | Reorder Point: {item.reorderPoint}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(item.status)}
                        <Button size="sm">Reorder</Button>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <StockAdjustmentDialog
        open={showAdjustmentDialog}
        onOpenChange={setShowAdjustmentDialog}
        productId={selectedProduct}
      />
    </div>
  )
}
