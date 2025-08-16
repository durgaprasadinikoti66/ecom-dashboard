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
  Truck,
  Package,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle,
  AlertTriangle,
  Search,
  Filter,
  MoreHorizontal,
  Plus,
  Download,
  RefreshCw,
  Calendar,
  Printer,
  Eye,
} from "lucide-react"
import { CreateShipmentDialog } from "@/components/create-shipment-dialog"
import { Progress } from "@/components/ui/progress"

const shippingStats = [
  {
    name: "Shipments Today",
    value: "89",
    change: "+15.3%",
    changeType: "increase",
    icon: Truck,
  },
  {
    name: "Pending Labels",
    value: "23",
    change: "-8.2%",
    changeType: "decrease",
    icon: Package,
  },
  {
    name: "In Transit",
    value: "156",
    change: "+12.1%",
    changeType: "increase",
    icon: Clock,
  },
  {
    name: "Delivered Today",
    value: "67",
    change: "+22.5%",
    changeType: "increase",
    icon: CheckCircle,
  },
]

const shipments = [
  {
    id: "SHP-001",
    orderId: "ORD-001",
    customer: "Sarah Johnson",
    carrier: "UPS",
    service: "Ground",
    trackingNumber: "1Z999AA1234567890",
    status: "in-transit",
    origin: "New York, NY",
    destination: "Los Angeles, CA",
    weight: "2.5 lbs",
    cost: 12.45,
    estimatedDelivery: "2024-01-18",
    createdDate: "2024-01-15",
    progress: 65,
  },
  {
    id: "SHP-002",
    orderId: "ORD-002",
    customer: "Mike Chen",
    carrier: "FedEx",
    service: "Express",
    trackingNumber: "1234567890123456",
    status: "delivered",
    origin: "Chicago, IL",
    destination: "Miami, FL",
    weight: "1.2 lbs",
    cost: 18.99,
    estimatedDelivery: "2024-01-16",
    createdDate: "2024-01-14",
    progress: 100,
  },
  {
    id: "SHP-003",
    orderId: "ORD-003",
    customer: "Emma Davis",
    carrier: "USPS",
    service: "Priority",
    trackingNumber: "9400111899562123456789",
    status: "pending",
    origin: "Seattle, WA",
    destination: "Boston, MA",
    weight: "3.8 lbs",
    cost: 15.75,
    estimatedDelivery: "2024-01-19",
    createdDate: "2024-01-15",
    progress: 0,
  },
  {
    id: "SHP-004",
    orderId: "ORD-004",
    customer: "James Wilson",
    carrier: "DHL",
    service: "Express",
    trackingNumber: "1234567890",
    status: "exception",
    origin: "Phoenix, AZ",
    destination: "Denver, CO",
    weight: "4.1 lbs",
    cost: 22.3,
    estimatedDelivery: "2024-01-17",
    createdDate: "2024-01-13",
    progress: 45,
  },
]

const carriers = [
  {
    name: "UPS",
    status: "connected",
    shipments: 45,
    avgCost: "$14.25",
    onTimeRate: 94,
    logo: "/placeholder.svg?height=32&width=32",
  },
  {
    name: "FedEx",
    status: "connected",
    shipments: 38,
    avgCost: "$16.80",
    onTimeRate: 96,
    logo: "/placeholder.svg?height=32&width=32",
  },
  {
    name: "USPS",
    status: "connected",
    shipments: 67,
    avgCost: "$8.45",
    onTimeRate: 89,
    logo: "/placeholder.svg?height=32&width=32",
  },
  {
    name: "DHL",
    status: "connected",
    shipments: 12,
    avgCost: "$24.50",
    onTimeRate: 92,
    logo: "/placeholder.svg?height=32&width=32",
  },
]

export function ShippingManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [showCreateDialog, setShowCreateDialog] = useState(false)

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { variant: "outline" as const, color: "text-yellow-600 border-yellow-600", icon: Clock },
      "label-created": { variant: "outline" as const, color: "text-blue-600 border-blue-600", icon: Package },
      "in-transit": { variant: "default" as const, color: "", icon: Truck },
      delivered: { variant: "default" as const, color: "bg-green-600", icon: CheckCircle },
      exception: { variant: "destructive" as const, color: "", icon: AlertTriangle },
    }

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending
    const Icon = config.icon

    return (
      <Badge variant={config.variant} className={config.color}>
        <Icon className="h-3 w-3 mr-1" />
        {status.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
      </Badge>
    )
  }

  const getCarrierBadge = (carrier: string) => {
    const carrierColors = {
      UPS: "bg-amber-100 text-amber-800",
      FedEx: "bg-purple-100 text-purple-800",
      USPS: "bg-blue-100 text-blue-800",
      DHL: "bg-red-100 text-red-800",
    }

    return (
      <Badge variant="secondary" className={carrierColors[carrier as keyof typeof carrierColors]}>
        {carrier}
      </Badge>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Shipping & Fulfillment</h1>
          <p className="text-muted-foreground">Manage shipments, labels, and carrier integrations</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button onClick={() => setShowCreateDialog(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Shipment
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {shippingStats.map((stat) => (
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
                {stat.change} from yesterday
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="shipments" className="space-y-4">
        <TabsList>
          <TabsTrigger value="shipments">Shipments</TabsTrigger>
          <TabsTrigger value="carriers">Carriers</TabsTrigger>
          <TabsTrigger value="labels">Label Queue</TabsTrigger>
          <TabsTrigger value="returns">Returns</TabsTrigger>
        </TabsList>

        <TabsContent value="shipments" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Shipments</CardTitle>
                  <CardDescription>Track and manage all shipments</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh Tracking
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-6">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 h-4 w-4 text-muted-foreground top-3" />
                  <Input
                    placeholder="Search shipments..."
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
                      <TableHead>Shipment ID</TableHead>
                      <TableHead>Order</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Carrier</TableHead>
                      <TableHead>Tracking</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Progress</TableHead>
                      <TableHead>Cost</TableHead>
                      <TableHead>Delivery</TableHead>
                      <TableHead className="w-12"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {shipments.map((shipment) => (
                      <TableRow key={shipment.id}>
                        <TableCell className="font-mono font-medium">{shipment.id}</TableCell>
                        <TableCell className="font-mono text-sm">{shipment.orderId}</TableCell>
                        <TableCell>{shipment.customer}</TableCell>
                        <TableCell>{getCarrierBadge(shipment.carrier)}</TableCell>
                        <TableCell>
                          <span className="font-mono text-xs bg-muted px-2 py-1 rounded">
                            {shipment.trackingNumber.slice(-8)}
                          </span>
                        </TableCell>
                        <TableCell>{getStatusBadge(shipment.status)}</TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <Progress value={shipment.progress} className="h-2" />
                            <div className="text-xs text-muted-foreground">{shipment.progress}%</div>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">${shipment.cost.toFixed(2)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-muted-foreground" />
                            {shipment.estimatedDelivery}
                          </div>
                        </TableCell>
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
                                Track Shipment
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Printer className="mr-2 h-4 w-4" />
                                Print Label
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <RefreshCw className="mr-2 h-4 w-4" />
                                Update Status
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-destructive">
                                <AlertTriangle className="mr-2 h-4 w-4" />
                                Report Issue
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

        <TabsContent value="carriers" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Shipping Carriers</CardTitle>
              <CardDescription>Manage carrier integrations and performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {carriers.map((carrier) => (
                  <Card key={carrier.name}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <div className="flex items-center gap-3">
                        <img
                          src={carrier.logo || "/placeholder.svg"}
                          alt={`${carrier.name} logo`}
                          className="h-8 w-8 rounded"
                        />
                        <div>
                          <CardTitle className="text-lg">{carrier.name}</CardTitle>
                          <div className="flex items-center gap-2">
                            <div className="h-2 w-2 bg-green-500 rounded-full" />
                            <span className="text-sm text-muted-foreground capitalize">{carrier.status}</span>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Shipments</p>
                          <p className="font-medium">{carrier.shipments}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Avg Cost</p>
                          <p className="font-medium">{carrier.avgCost}</p>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">On-time Rate</span>
                          <span className="font-medium">{carrier.onTimeRate}%</span>
                        </div>
                        <Progress value={carrier.onTimeRate} className="h-2" />
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                          Configure
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                          View Rates
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="labels" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Label Queue</CardTitle>
                  <CardDescription>Pending labels ready for printing</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Printer className="h-4 w-4 mr-2" />
                    Print All
                  </Button>
                  <Button size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Bulk Create
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No labels in queue</p>
                <p className="text-sm text-muted-foreground">Labels ready for printing will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="returns" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Returns & Exchanges</CardTitle>
              <CardDescription>Manage return shipments and exchanges</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <RefreshCw className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No returns to process</p>
                <p className="text-sm text-muted-foreground">Return requests will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <CreateShipmentDialog open={showCreateDialog} onOpenChange={setShowCreateDialog} />
    </div>
  )
}
