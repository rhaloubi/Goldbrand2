import { Suspense } from "react";
import { Package2, Users, ShoppingCart, ArrowUpDown } from "lucide-react";

import { DashboardCard } from "../../../../components/dashboard/DashboardCard";
import { LineChart, PieChart } from "../../../../components/dashboard/Charts";
import { Card, CardContent, CardHeader, CardTitle } from "../../../../components/ui/card";

async function getProducts() {
  try {    
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products`, {
      cache: "no-store"
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    if (data.success) {
      return data;
    } else {
      throw new Error(data.message || 'Failed to fetch products');
    }
  } catch (error) {
    console.error("Failed to fetch products:", error);
    throw error; // Re-throw to let Next.js handle the error
  } 
}

export default async function DashboardPage() {
  const { data: products } = await getProducts();

  // Calculate statistics
  const totalProducts = products.length;
  const totalValue = products.reduce((acc: number, product: any) => acc + product.price * product.quantity, 0);
  const lowStock = products.filter((product: any) => product.quantity < 10).length;

  // Prepare chart data
  const categoryCounts = products.reduce((acc: any, product: any) => {
    acc[product.category] = (acc[product.category] || 0) + 1;
    return acc;
  }, {});

  const pieChartData = {
    labels: Object.keys(categoryCounts),
    datasets: [
      {
        data: Object.values(categoryCounts),
        backgroundColor: [
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4BC0C0",
          "#9966FF",
        ],
      },
    ],
  };

  const lineChartData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Sales",
        data: [12, 19, 3, 5, 2, 3],
        borderColor: "#36A2EB",
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="p-6 space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          title="Total Products"
          value={totalProducts}
          icon={<Package2 className="h-4 w-4 text-muted-foreground" />}
        />
        <DashboardCard
          title="Total Value"
          value={`${totalValue.toFixed(2)}dh`}
          icon={<ShoppingCart className="h-4 w-4 text-muted-foreground" />}
        />
        <DashboardCard
          title="Low Stock Items"
          value={lowStock}
          icon={<ArrowUpDown className="h-4 w-4 text-muted-foreground" />}
        />
        <DashboardCard
          title="Categories"
          value={Object.keys(categoryCounts).length}
          icon={<Users className="h-4 w-4 text-muted-foreground" />}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Sales Overview</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <Suspense fallback={<div>Loading chart...</div>}>
              <LineChart data={lineChartData} />
            </Suspense>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Category Distribution</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <Suspense fallback={<div>Loading chart...</div>}>
              <PieChart data={pieChartData} />
            </Suspense>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

