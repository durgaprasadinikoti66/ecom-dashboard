"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  Download,
  RefreshCw,
  BarChart3,
  PieChartIcon,
  Activity,
} from "lucide-react"

const salesData = [
  { month: "Jan", amazon: 12400, shopify: 8900, ebay: 6700, total: 28000 },
  { month: "Feb", amazon: 13200, shopify: 9400, ebay: 7100, total: 29700 },
  { month: "Mar", amazon: 14800, shopify: 10200, ebay: 7800, total: 32800 },
  { month: "Apr", amazon: 15600, shopify: 11100, ebay: 8200, total: 34900 },
  { month: "May", amazon: 16900, shopify: 12300, ebay: 8900, total: 38100 },
  { month: "Jun", amazon: 18200, shopify: 13500, ebay: 9600, total: 41300 },
]

const channelData = [
  { name: "Amazon", value: 45, color: "#FF9500" },
  { name: "Shopify", value: 32, color: "#96BF48" },
  { name: "eBay", value: 23, color: "#0064D2" },
]

const topProducts = [
  { name: "Wireless Bluetooth Headphones", sales: 245, revenue: 19600, growth: 12.5 },
  { name: "Organic Cotton T-Shirt", sales: 189, revenue: 4725, growth: -3.2 },
  { name: "Stainless Steel Water Bottle", sales: 156, revenue: 5460, growth: 8.7 },
  { name: "Yoga Mat Premium", sales: 134, revenue: 6698, growth: 15.3 },
  { name: "LED Desk Lamp", sales: 98, revenue: 8820, growth: 22.1 },
]

const inventoryTurnover = [
  { category: "Electronics", turnover: 8.2, daysOnHand: 44 },
  { category: "Clothing", turnover: 6.5, daysOnHand: 56 },
  { category: "Home & Garden", turnover: 4.8, daysOnHand: 76 },
  { category: "Sports", turnover: 7.1, daysOnHand: 51 },
  { category: "Books", turnover: 3.2, daysOnHand: 114 },
]

const customerMetrics = [
  { metric: "New Customers", value: "1,247", change: "+18.2%", trend: "up" },
  { metric: "Returning Customers", value: "3,891", change: "+12.5%", trend: "up" },
  { metric: "Avg Order Value", value: "$67.45", change: "+5.8%", trend: "up" },
  { metric: "Customer Lifetime Value", value: "$234.67", change: "+8.9%", trend: "up" },
]

const revenueData = [
  { date: "2024-01-01", revenue: 1200 },
  { date: "2024-01-02", revenue: 1450 },
  { date: "2024-01-03", revenue: 1100 },
  { date: "2024-01-04", revenue: 1680 },
  { date: "2024-01-05", revenue: 1890 },
  { date: "2024-01-06", revenue: 2100 },
  { date: "2024-01-07", revenue: 1750 },
]

export function ReportsAnalytics() {
  const [dateRange, setDateRange] = useState("30d")
  const [selectedChannel, setSelectedChannel] = useState("all")

  const kpiCards = [
    {
      title: "Total Revenue",
      value: "$245,678",
      change: "+18.7%",
      trend: "up",
      icon: DollarSign,
    },
    {
      title: "Total Orders",
      value: "3,642",
      change: "+12.3%",
      trend: "up",
      icon: ShoppingCart,
    },
    {
      title: "Products Sold",
      value: "8,921",
      change: "+15.8%",
      trend: "up",
      icon: Package,
    },
    {
      title: "Active Customers",
      value: "5,138",
      change: "+9.2%",
      trend: "up",
      icon: Users,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Reports & Analytics</h1>
          <p className="text-muted-foreground">Insights and performance metrics across all channels</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpiCards.map((kpi) => (
          <Card key={kpi.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
              <kpi.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <p className="text-xs text-muted-foreground flex items-center">
                {kpi.trend === "up" ? (
                  <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
                ) : (
                  <TrendingDown className="h-3 w-3 mr-1 text-red-500" />
                )}
                {kpi.change} from last period
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Analytics Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sales">Sales Analytics</TabsTrigger>
          <TabsTrigger value="inventory">Inventory Reports</TabsTrigger>
          <TabsTrigger value="customers">Customer Insights</TabsTrigger>
          <TabsTrigger value="channels">Channel Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Revenue Trend */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Revenue Trend
                </CardTitle>
                <CardDescription>Daily revenue over the last 7 days</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" tickFormatter={(value) => new Date(value).toLocaleDateString()} />
                    <YAxis tickFormatter={(value) => `$${value}`} />
                    <Tooltip
                      labelFormatter={(value) => new Date(value).toLocaleDateString()}
                      formatter={(value) => [`$${value}`, "Revenue"]}
                    />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="hsl(var(--primary))"
                      fill="hsl(var(--primary))"
                      fillOpacity={0.3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Channel Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChartIcon className="h-5 w-5" />
                  Sales by Channel
                </CardTitle>
                <CardDescription>Revenue distribution across channels</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={channelData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {channelData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Top Products */}
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Products</CardTitle>
              <CardDescription>Best selling products by revenue</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <div key={product.name} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-medium">{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-muted-foreground">{product.sales} units sold</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">${product.revenue.toLocaleString()}</p>
                      <div className="flex items-center gap-1">
                        {product.growth > 0 ? (
                          <TrendingUp className="h-3 w-3 text-green-500" />
                        ) : (
                          <TrendingDown className="h-3 w-3 text-red-500" />
                        )}
                        <span className={`text-xs ${product.growth > 0 ? "text-green-500" : "text-red-500"}`}>
                          {product.growth > 0 ? "+" : ""}
                          {product.growth}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sales" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Sales Performance by Channel
              </CardTitle>
              <CardDescription>Monthly sales comparison across all channels</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis tickFormatter={(value) => `$${value / 1000}k`} />
                  <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, ""]} />
                  <Legend />
                  <Bar dataKey="amazon" stackId="a" fill="#FF9500" name="Amazon" />
                  <Bar dataKey="shopify" stackId="a" fill="#96BF48" name="Shopify" />
                  <Bar dataKey="ebay" stackId="a" fill="#0064D2" name="eBay" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inventory" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Inventory Turnover by Category</CardTitle>
              <CardDescription>How quickly inventory moves by product category</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {inventoryTurnover.map((item) => (
                  <div key={item.category} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{item.category}</p>
                      <p className="text-sm text-muted-foreground">{item.daysOnHand} days on hand</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{item.turnover}x</p>
                      <p className="text-sm text-muted-foreground">turnover rate</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customers" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {customerMetrics.map((metric) => (
              <Card key={metric.metric}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">{metric.metric}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metric.value}</div>
                  <p className="text-xs text-muted-foreground flex items-center">
                    {metric.trend === "up" ? (
                      <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
                    ) : (
                      <TrendingDown className="h-3 w-3 mr-1 text-red-500" />
                    )}
                    {metric.change} from last month
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Customer Acquisition Trend</CardTitle>
              <CardDescription>New vs returning customers over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="amazon" stroke="#FF9500" strokeWidth={2} name="New Customers" />
                  <Line type="monotone" dataKey="shopify" stroke="#96BF48" strokeWidth={2} name="Returning Customers" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="channels" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            {channelData.map((channel) => (
              <Card key={channel.name}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {channel.name}
                    <Badge variant="secondary" style={{ backgroundColor: channel.color, color: "white" }}>
                      {channel.value}%
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Revenue Share</span>
                      <span className="font-medium">{channel.value}%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Orders</span>
                      <span className="font-medium">1,247</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Avg Order Value</span>
                      <span className="font-medium">$67.45</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Conversion Rate</span>
                      <span className="font-medium">3.2%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
