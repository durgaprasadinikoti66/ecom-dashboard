"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Edit,
  Trash2,
  RefreshCw,
  Upload,
  Download,
  Eye,
  AlertCircle,
} from "lucide-react"
import { AddProductDialog } from "@/components/add-product-dialog"

const products = [
  {
    id: "PRD-001",
    name: "Wireless Bluetooth Headphones",
    sku: "WBH-001",
    category: "Electronics",
    price: 79.99,
    stock: 45,
    status: "active",
    channels: ["Amazon", "Shopify"],
    lastSync: "2 min ago",
    image: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "PRD-002",
    name: "Organic Cotton T-Shirt",
    sku: "OCT-002",
    category: "Clothing",
    price: 24.99,
    stock: 12,
    status: "low-stock",
    channels: ["Shopify", "eBay"],
    lastSync: "5 min ago",
    image: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "PRD-003",
    name: "Stainless Steel Water Bottle",
    sku: "SSWB-003",
    category: "Home & Garden",
    price: 34.99,
    stock: 0,
    status: "out-of-stock",
    channels: ["Amazon", "eBay"],
    lastSync: "1 hour ago",
    image: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "PRD-004",
    name: "Yoga Mat Premium",
    sku: "YMP-004",
    category: "Sports",
    price: 49.99,
    stock: 78,
    status: "active",
    channels: ["Amazon", "Shopify", "eBay"],
    lastSync: "3 min ago",
    image: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "PRD-005",
    name: "LED Desk Lamp",
    sku: "LDL-005",
    category: "Electronics",
    price: 89.99,
    stock: 23,
    status: "active",
    channels: ["Shopify"],
    lastSync: "10 min ago",
    image: "/placeholder.svg?height=40&width=40",
  },
]

const stats = [
  { label: "Total Products", value: "1,234", change: "+12" },
  { label: "Active Listings", value: "1,156", change: "+8" },
  { label: "Low Stock", value: "23", change: "-5" },
  { label: "Out of Stock", value: "8", change: "+2" },
]

export function ProductCatalogue() {
  const [searchTerm, setSearchTerm] = useState("")
  const [showAddDialog, setShowAddDialog] = useState(false)

  const getStatusBadge = (status: string, stock: number) => {
    if (status === "out-of-stock" || stock === 0) {
      return <Badge variant="destructive">Out of Stock</Badge>
    }
    if (status === "low-stock" || stock < 20) {
      return (
        <Badge variant="outline" className="text-orange-600 border-orange-600">
          Low Stock
        </Badge>
      )
    }
    return <Badge variant="default">Active</Badge>
  }

  const getChannelBadges = (channels: string[]) => {
    return channels.map((channel) => (
      <Badge key={channel} variant="secondary" className="text-xs">
        {channel}
      </Badge>
    ))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Product Catalogue</h1>
          <p className="text-muted-foreground">Manage your products across all sales channels</p>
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
          <Button onClick={() => setShowAddDialog(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.change} from last week</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Products</CardTitle>
              <CardDescription>Manage your product inventory and listings</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Sync All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 h-4 w-4 text-muted-foreground top-3" />
              <Input
                placeholder="Search products..."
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

          {/* Products Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12"></TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead>SKU</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Channels</TableHead>
                  <TableHead>Last Sync</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="h-10 w-10 rounded-md object-cover"
                      />
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{product.name}</div>
                        <div className="text-sm text-muted-foreground">{product.id}</div>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{product.sku}</TableCell>
                    <TableCell>{product.category}</TableCell>
                    <TableCell className="font-medium">${product.price}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {product.stock < 20 && product.stock > 0 && <AlertCircle className="h-4 w-4 text-orange-500" />}
                        {product.stock}
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(product.status, product.stock)}</TableCell>
                    <TableCell>
                      <div className="flex gap-1 flex-wrap">{getChannelBadges(product.channels)}</div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{product.lastSync}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Product
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <RefreshCw className="mr-2 h-4 w-4" />
                            Sync Now
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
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

      <AddProductDialog open={showAddDialog} onOpenChange={setShowAddDialog} />
    </div>
  )
}
