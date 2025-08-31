import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, DollarSign, AlertTriangle, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import { Product, ProductFormData } from "@/types/inventory";
import { productAPI } from "@/services/api";
import ProductForm from "@/components/ProductForm";
import ProductsTable from "@/components/ProductsTable";

export default function Dashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch products from backend
  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const response = await productAPI.getProducts();
      if (response.success && response.data) {
        setProducts(response.data);
      }
    } catch (error: any) {
      console.error('Error fetching products:', error);
      toast.error('Failed to fetch products');
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Handle form submission
  const handleProductSubmit = async (productData: ProductFormData) => {
    try {
      setIsSubmitting(true);
      const response = await productAPI.createProduct(productData);
      
      if (response.success) {
        toast.success('Product added successfully!');
        // Automatically refresh the products list
        await fetchProducts();
      } else {
        toast.error(response.message || 'Failed to add product');
      }
    } catch (error: any) {
      console.error('Error creating product:', error);
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error('Failed to add product. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Fetch products on component mount
  useEffect(() => {
    fetchProducts();
  }, []);

  // Calculate dashboard stats from real data
  const totalProducts = products.length;
  const lowStockProducts = products.filter(p => p.quantity < 5);
  const totalRevenue = products.reduce((sum, product) => sum + (product.price * product.quantity), 0);
  const totalSales = 0; // This would come from sales data in a real app

  return (
    <div className="space-y-6">
      {/* Dashboard Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProducts}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSales}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inventory Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toFixed(2)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock Alerts</CardTitle>
            <AlertTriangle className="h-5 w-5 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{lowStockProducts.length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Product Form and Table */}
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
        {/* Product Form */}
        <div className="lg:col-span-1">
          <ProductForm onSubmit={handleProductSubmit} isLoading={isSubmitting} />
        </div>

        {/* Products Table */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Products Inventory</CardTitle>
            </CardHeader>
            <CardContent>
              <ProductsTable products={products} isLoading={isLoading} />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Low Stock Alerts */}
      {lowStockProducts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-warning" />
              Low Stock Alert
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {lowStockProducts.map((product) => (
                <div key={product._id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-muted-foreground">${product.price}</p>
                  </div>
                  <Badge variant="destructive">
                    {product.quantity} left
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}