"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Minus } from "lucide-react"

interface StockAdjustmentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  productId: string | null
}

export function StockAdjustmentDialog({ open, onOpenChange, productId }: StockAdjustmentDialogProps) {
  const [adjustmentType, setAdjustmentType] = useState<"increase" | "decrease">("increase")
  const [quantity, setQuantity] = useState("")
  const [reason, setReason] = useState("")

  const adjustmentReasons = [
    "Damaged goods",
    "Lost inventory",
    "Found inventory",
    "Supplier return",
    "Customer return",
    "Theft/shrinkage",
    "Inventory count correction",
    "Other",
  ]

  const handleSubmit = () => {
    // Handle stock adjustment logic here
    console.log("Stock adjustment:", { productId, adjustmentType, quantity, reason })
    onOpenChange(false)
    setQuantity("")
    setReason("")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Adjust Stock</DialogTitle>
          <DialogDescription>Make manual adjustments to inventory levels</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Product Info */}
          {productId && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Product: {productId}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="text-sm text-muted-foreground">
                  Current Stock: <span className="font-medium">45 units</span>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Adjustment Type */}
          <div className="space-y-2">
            <Label>Adjustment Type</Label>
            <div className="flex gap-2">
              <Button
                variant={adjustmentType === "increase" ? "default" : "outline"}
                size="sm"
                onClick={() => setAdjustmentType("increase")}
                className="flex-1"
              >
                <Plus className="h-4 w-4 mr-2" />
                Increase
              </Button>
              <Button
                variant={adjustmentType === "decrease" ? "default" : "outline"}
                size="sm"
                onClick={() => setAdjustmentType("decrease")}
                className="flex-1"
              >
                <Minus className="h-4 w-4 mr-2" />
                Decrease
              </Button>
            </div>
          </div>

          {/* Quantity */}
          <div className="space-y-2">
            <Label htmlFor="quantity">Quantity</Label>
            <Input
              id="quantity"
              type="number"
              placeholder="Enter quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              min="1"
            />
          </div>

          {/* Reason */}
          <div className="space-y-2">
            <Label htmlFor="reason">Reason</Label>
            <Select value={reason} onValueChange={setReason}>
              <SelectTrigger>
                <SelectValue placeholder="Select reason" />
              </SelectTrigger>
              <SelectContent>
                {adjustmentReasons.map((reasonOption) => (
                  <SelectItem key={reasonOption} value={reasonOption.toLowerCase().replace(/\s+/g, "-")}>
                    {reasonOption}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea id="notes" placeholder="Additional notes about this adjustment" rows={3} />
          </div>

          {/* Preview */}
          {quantity && (
            <Card className="bg-muted/50">
              <CardContent className="pt-4">
                <div className="text-sm">
                  <div className="flex justify-between">
                    <span>Current Stock:</span>
                    <span>45 units</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Adjustment:</span>
                    <span className={adjustmentType === "increase" ? "text-green-600" : "text-red-600"}>
                      {adjustmentType === "increase" ? "+" : "-"}
                      {quantity} units
                    </span>
                  </div>
                  <div className="flex justify-between font-medium border-t pt-2 mt-2">
                    <span>New Stock:</span>
                    <span>
                      {adjustmentType === "increase"
                        ? 45 + Number.parseInt(quantity || "0")
                        : 45 - Number.parseInt(quantity || "0")}{" "}
                      units
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={!quantity || !reason}>
            Apply Adjustment
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
