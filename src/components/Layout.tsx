import { Sidebar, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Package, BarChart3, Plus, Home, AlertTriangle } from "lucide-react";
import { Link, Outlet, useLocation } from "react-router-dom";

const menuItems = [
  { title: "Dashboard", icon: Home, path: "/" },
  { title: "Products", icon: Package, path: "/products" },
  { title: "Add Product", icon: Plus, path: "/add-product" },
  { title: "Sales Report", icon: BarChart3, path: "/sales" },
  { title: "Low Stock", icon: AlertTriangle, path: "/low-stock" },
];

export default function Layout() {
  const location = useLocation();

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <Sidebar>
          <SidebarContent>
            <div className="p-4">
              <h1 className="text-xl font-bold text-primary">Inventory Pro</h1>
            </div>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.path}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={location.pathname === item.path}
                  >
                    <Link to={item.path} className="flex items-center gap-3">
                      <item.icon size={20} />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>

        <main className="flex-1 overflow-auto">
          <header className="border-b bg-card p-4 flex items-center gap-4">
            <SidebarTrigger />
            <h2 className="text-lg font-semibold">
              {menuItems.find(item => item.path === location.pathname)?.title || "Inventory Management"}
            </h2>
          </header>
          
          <div className="p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}