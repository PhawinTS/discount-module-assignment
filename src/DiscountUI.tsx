import { useState } from "react";
import {  Card, CardHeader, CardTitle, CardContent, } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Separator } from "./components/ui/separator";
import { Badge } from "./components/ui/badget";

// ----------------------
// Types
// ----------------------
interface Item {
  name: string;
  price: number;
  category: string;
}

type Coupon =
  | { type: "fixed"; amount: number }
  | { type: "percent"; percent: number };

type OnTop =
  | { type: "category"; category: string; percent: number }
  | { type: "points"; points: number };

interface Seasonal {
  type: "seasonal";
  every: number;
  discount: number;
}

type Campaign = Coupon | OnTop | Seasonal;

// ----------------------
// Discount Logic (Follows Required Order)
// ----------------------
function calculate(items: Item[], campaigns: Campaign[]) {
  let total = items.reduce((sum, i) => sum + i.price, 0);
  const breakdown: string[] = [];

  // 1) Coupon
  const coupon = campaigns.find((c) =>
    c.type === "fixed" || c.type === "percent"
  ) as Coupon | undefined;

  if (coupon) {
    if (coupon.type === "fixed") {
      breakdown.push(`Coupon Fixed -${coupon.amount} THB`);
      total -= coupon.amount;
    } else {
      breakdown.push(`Coupon ${coupon.percent}%`);
      total -= total * (coupon.percent / 100);
    }
  }

  // 2) On Top
  const ontop = campaigns.find((c) =>
    c.type === "category" || c.type === "points"
  ) as OnTop | undefined;

  if (ontop) {
    if (ontop.type === "category") {
      const catTotal = items
        .filter((i) => i.category === ontop.category)
        .reduce((s, i) => s + i.price, 0);

      const discount = catTotal * (ontop.percent / 100);
      breakdown.push(`On Top Category ${ontop.percent}% (-${discount} THB)`);
      total -= discount;
    } else {
      const limit = total * 0.2;
      const using = Math.min(limit, ontop.points);
      breakdown.push(`On Top Points -${using} THB`);
      total -= using;
    }
  }

  // 3) Seasonal
  const seasonal = campaigns.find(
    (c) => c.type === "seasonal"
  ) as Seasonal | undefined;

  if (seasonal) {
    const times = Math.floor(total / seasonal.every);
    const discount = times * seasonal.discount;
    breakdown.push(`Seasonal ${times} × ${seasonal.discount} = -${discount}`);
    total -= discount;
  }

  return { total: Math.max(0, Number(total.toFixed(2))), breakdown };
}

// ----------------------
// UI Component
// ----------------------
export default function DiscountUI() {
  const [items] = useState<Item[]>([
    { name: "T-Shirt", price: 350, category: "Clothing" },
    { name: "Hat", price: 250, category: "Accessories" },
  ]);

  const [campaigns, setCampaigns] = useState<Campaign[]>([]);

  const toggle = (c: Campaign) => {
    setCampaigns((prev) => {
      if (prev.find((x) => x.type === c.type)) {
        return prev.filter((x) => x.type !== c.type);
      }
      return [...prev, c];
    });
  };

  const { total, breakdown } = calculate(items, campaigns);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-8 gap-6">
      <h1 className="text-3xl font-bold">🛒 Discount Module</h1>

      {/* Items */}
      <Card className="w-full max-w-xl">
        <CardHeader>
          <CardTitle>Items in Cart</CardTitle>
        </CardHeader>
        <CardContent>
          {items.map((i) => (
            <div
              key={i.name}
              className="flex justify-between py-2 border-b text-sm"
            >
              <span>{i.name}</span>
              <span>{i.price} THB</span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Campaigns */}
      <Card className="w-full max-w-xl">
        <CardHeader>
          <CardTitle>Apply Discount Campaigns</CardTitle>
        </CardHeader>

        <CardContent className="space-y-3">

          <Button
            className="w-full"
            variant="default"
            onClick={() => toggle({ type: "fixed", amount: 50 })}
          >
            Coupon – Fixed 50 THB
          </Button>

          <Button
            className="w-full"
            variant="default"
            onClick={() => toggle({ type: "percent", percent: 10 })}
          >
            Coupon – 10%
          </Button>

          <Button
            className="w-full bg-green-600 hover:bg-green-700"
            onClick={() =>
              toggle({
                type: "category",
                category: "Clothing",
                percent: 15,
              })
            }
          >
            On Top – Clothing 15%
          </Button>

          <Button
            className="w-full bg-yellow-500 hover:bg-yellow-600"
            onClick={() => toggle({ type: "points", points: 60 })}
          >
            On Top – 60 Points
          </Button>

          <Button
            className="w-full bg-purple-600 hover:bg-purple-700"
            onClick={() =>
              toggle({
                type: "seasonal",
                every: 300,
                discount: 40,
              })
            }
          >
            Seasonal – Every 300, Discount 40
          </Button>

          <Separator className="my-4" />

          <h3 className="font-semibold mb-2">Active Campaigns</h3>
          {campaigns.length === 0 && (
            <p className="text-gray-500 text-sm">None selected</p>
          )}

          {campaigns.map((c, i) => (
            <Badge key={i} variant="outline" className="mr-2">
              {JSON.stringify(c)}
            </Badge>
          ))}
        </CardContent>
      </Card>

      {/* Final Price */}
      <Card className="w-full max-w-xl">
        <CardHeader>
          <CardTitle>Final Calculation</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-lg font-semibold mb-3">
            Final Price: <span className="text-blue-600">{total} THB</span>
          </div>

          <Separator className="my-3" />

          <div className="text-sm space-y-1">
            {breakdown.map((b, i) => (
              <p key={i}>• {b}</p>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
