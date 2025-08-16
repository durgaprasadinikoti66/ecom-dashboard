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
import { Separator } from "@/components/ui/separator"
import { Package, MapPin, Truck, Calculator } from "lucide-react"

interface CreateShipmentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CreateShipmentDialog({ open, onOpenChange }: CreateShipmentDialogProps) {
  const [selectedCarrier, setSelectedCarrier] = useState("")
  const [selectedService, setSelectedService] = useState("")
  const [showRates, setShowRates] = useState(false)

  const carriers = ["UPS", "FedEx", "USPS", "DHL"]
  const services = {
    UPS: ["Ground", "3 Day Select", "2nd Day Air", "Next Day Air"],
    FedEx: ["Ground", "Express Saver", "2Day", "Standard Overnight"],
    USPS: ["Ground Advantage", "Priority Mail", "Priority Mail Express"],
    DHL: ["Ground", "Express Worldwide", "Express 12:00"],
  }

  const mockRates = [
    { carrier: "UPS", service: "Ground", cost: 12.45, days: "3-5", selected: false },
    { carrier: "UPS", service: "3 Day Select", cost: 18.99, days: "3", selected: true },
    { carrier: "FedEx", service: "Ground", cost: 11.75, days: "3-5", selected: false },
    { carrier: "FedEx", service: "Express Saver", cost: 22.3, days: "3", selected: false },
    { carrier: "USPS", service: "Priority Mail", cost: 15.75, days: "2-3", selected: false },
  ]

  const handleGetRates = () => {
    setShowRates(true)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Shipment</DialogTitle>
          <DialogDescription>Generate shipping labels and track packages</DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Package Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Package className="h-5 w-5" />
                Package Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (lbs)</Label>
                  <Input id="weight" type="number" placeholder="0.0" step="0.1" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="value">Declared Value ($)</Label>
                  <Input id="value" type="number" placeholder="0.00" step="0.01" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="length">Length (in)</Label>
                  <Input id="length" type="number" placeholder="0" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="width">Width (in)</Label>
                  <Input id="width" type="number" placeholder="0" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="height">Height (in)</Label>
                  <Input id="height" type="number" placeholder="0" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Contents Description</Label>
                <Textarea id="description" placeholder="Describe package contents" rows={2} />
              </div>
            </CardContent>
          </Card>

          {/* Shipping Addresses */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Addresses
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-sm font-medium">From Address</Label>
                <div className="mt-2 p-3 bg-muted rounded-md text-sm">
                  <p className="font-medium">Your Warehouse</p>
                  <p>123 Business St</p>
                  <p>New York, NY 10001</p>
                  <p>United States</p>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <Label className="text-sm font-medium">To Address</Label>
                <div className="grid grid-cols-2 gap-3">
                  <Input placeholder="First Name" />
                  <Input placeholder="Last Name" />
                </div>
                <Input placeholder="Company (Optional)" />
                <Input placeholder="Address Line 1" />
                <Input placeholder="Address Line 2 (Optional)" />
                <div className="grid grid-cols-3 gap-3">
                  <Input placeholder="City" />
                  <Input placeholder="State" />
                  <Input placeholder="ZIP Code" />
                </div>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Country" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="us">United States</SelectItem>
                    <SelectItem value="ca">Canada</SelectItem>
                    <SelectItem value="mx">Mexico</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Shipping Options */}
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Truck className="h-5 w-5" />
                Shipping Options
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {!showRates ? (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="carrier">Carrier</Label>
                    <Select value={selectedCarrier} onValueChange={setSelectedCarrier}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select carrier" />
                      </SelectTrigger>
                      <SelectContent>
                        {carriers.map((carrier) => (
                          <SelectItem key={carrier} value={carrier}>
                            {carrier}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="service">Service</Label>
                    <Select value={selectedService} onValueChange={setSelectedService}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select service" />
                      </SelectTrigger>
                      <SelectContent>
                        {selectedCarrier &&
                          services[selectedCarrier as keyof typeof services]?.map((service) => (
                            <SelectItem key={service} value={service}>
                              {service}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">Available Rates</h4>
                    <Button variant="outline" size="sm" onClick={() => setShowRates(false)}>
                      Change Options
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {mockRates.map((rate, index) => (
                      <div
                        key={index}
                        className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                          rate.selected ? "border-primary bg-primary/5" : "border-border hover:bg-muted/50"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">
                              {rate.carrier} {rate.service}
                            </p>
                            <p className="text-sm text-muted-foreground">{rate.days} business days</p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">${rate.cost.toFixed(2)}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {!showRates && (
                <Button onClick={handleGetRates} className="w-full">
                  <Calculator className="h-4 w-4 mr-2" />
                  Get Shipping Rates
                </Button>
              )}
            </CardContent>
          </Card>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          {showRates && (
            <>
              <Button variant="outline">Save Draft</Button>
              <Button>Create Label</Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
