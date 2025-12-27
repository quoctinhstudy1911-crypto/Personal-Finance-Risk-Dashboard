import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

const assets = [
  {
    href: "/savings",
    title: "Savings",
    description: "Low risk, stable returns.",
    color: "bg-green-500",
  },
  {
    href: "/bonds",
    title: "Bonds",
    description: "Moderate risk, steady income.",
    color: "bg-yellow-500",
  },
  {
    href: "/funds",
    title: "Index Funds",
    description: "High risk, market growth.",
    color: "bg-orange-500",
  },
  {
    href: "/crypto",
    title: "Crypto",
    description: "Extreme risk, high volatility.",
    color: "bg-red-500",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center space-y-8 py-12">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">
          Personal Finance Risk Dashboard
        </h1>
        <p className="text-muted-foreground text-lg max-w-[600px]">
          Explore projected returns across different asset classes. Understand the relationship between risk and reward.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 w-full max-w-5xl">
        {assets.map((asset) => (
          <Link key={asset.href} href={asset.href} className="transition-transform hover:scale-105">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <div className={`h-3 w-3 rounded-full ${asset.color}`} />
                  <span>{asset.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  {asset.description}
                </p>
                <div className="flex items-center text-primary font-medium text-sm text-blue-600">
                  View Dashboard <ArrowRight className="ml-1 h-4 w-4" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
