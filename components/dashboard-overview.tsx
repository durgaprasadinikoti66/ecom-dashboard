import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, Package, ShoppingCart, AlertTriangle, ExternalLink, RefreshCw } from "lucide-react"

const stats = [
  {
    name: "Total Orders",
    value: "2,847",
    change: "+12.5%",
    changeType: "increase",
    icon: ShoppingCart,
  },
  {
    name: "Products Listed",
    value: "1,234",
    change: "+3.2%",
    changeType: "increase",
    icon: Package,
  },
  {
    name: "Low Stock Items",
    value: "23",
    change: "-8.1%",
    changeType: "decrease",
    icon: AlertTriangle,
  },
  {
    name: "Revenue",
    value: "$45,231",
    change: "+18.7%",
    changeType: "increase",
    icon: TrendingUp,
  },
]

const channels = [
  { name: "Amazon", status: "connected", orders: 1247, sync: "2 min ago" },
  { name: "Shopify", status: "connected", orders: 892, sync: "1 min ago" },
  { name: "eBay", status: "connected", orders: 708, sync: "3 min ago" },
]

const recentOrders = [
  { id: "#ORD-001", customer: "Sarah Johnson", channel: "Amazon", amount: "$127.50", status: "processing" },
  { id: "#ORD-002", customer: "Mike Chen", channel: "Shopify", amount: "$89.99", status: "shipped" },
  { id: "#ORD-003", customer: "Emma Davis", channel: "eBay", amount: "$234.00", status: "pending" },
  { id: "#ORD-004", customer: "James Wilson", channel: "Amazon", amount: "$156.75", status: "delivered" },
]

export function DashboardOverview() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's what's happening with your store.</p>
        </div>
        <Button>
          <RefreshCw className="h-4 w-4 mr-2" />
          Sync All Channels
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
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
                {stat.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Channel Status */}
        <Card>
          <CardHeader>
            <CardTitle>Sales Channels</CardTitle>
            <CardDescription>Monitor your connected marketplaces</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {channels.map((channel) => (
              <div key={channel.name} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="h-2 w-2 bg-green-500 rounded-full" />
                  <div>
                    <p className="font-medium">{channel.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {channel.orders} orders • Last sync: {channel.sync}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>Latest orders across all channels</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{order.id}</p>
                    <p className="text-sm text-muted-foreground">
                      {order.customer} • {order.channel}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{order.amount}</p>
                    <Badge
                      variant={
                        order.status === "delivered"
                          ? "default"
                          : order.status === "shipped"
                            ? "secondary"
                            : order.status === "processing"
                              ? "outline"
                              : "destructive"
                      }
                    >
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
