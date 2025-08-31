import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Package } from "lucide-react";
import { mockProducts } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

export default function LowStock() {
  const { toast } = useToast();
  const lowStockProducts = mockProducts.filter(p => p.stock < 5);

  const handleRestock = (productName: string) => {
    toast({
      title: "Restock Initiated",
      description: `Restock order for ${productName} has been placed.`,
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-warning" />
            Low Stock Alert ({lowStockProducts.length} items)
          </CardTitle>
        </CardHeader>
        <CardContent>
          {lowStockProducts.length === 0 ? (
            <div className="text-center py-8">
              <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-lg font-medium">All products are well stocked!</p>
              <p className="text-muted-foreground">No items require immediate restocking.</p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {lowStockProducts.map((product) => (
                <Card key={product.id} className="border-warning/20">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center justify-between">
                      {product.name}
                      <Badge variant="destructive">
                        {product.stock} left
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Price:</span>
                        <span className="font-semibold">${product.price}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Category:</span>
                        <Badge variant="outline">{product.category}</Badge>
                      </div>
                      <div className="pt-2">
                        <Button 
                          className="w-full" 
                          size="sm"
                          onClick={() => handleRestock(product.name)}
                        >
                          Order Restock
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}