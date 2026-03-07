import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { StockItem } from "@/hooks/useStaffData";
import { Edit, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface StockTabProps {
  stock: StockItem[];
  userId: string;
  refetch: () => void;
}

export const StockTab = ({ stock, userId, refetch }: StockTabProps) => {
  const [formData, setFormData] = useState({
    item_name: "",
    quantity: "",
    low_stock_limit: "10",
  });
  const [editStock, setEditStock] = useState<StockItem | null>(null);
  const { toast } = useToast();

  const lowStockCount = stock.filter(item => item.quantity < item.low_stock_limit).length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { error } = await supabase.from("stock").insert({
      staff_user_id: userId,
      item_name: formData.item_name,
      quantity: parseInt(formData.quantity),
      low_stock_limit: parseInt(formData.low_stock_limit),
    });

    if (error) {
      toast({ title: "Error", description: "Failed to add stock item", variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Stock item added successfully" });
      setFormData({
        item_name: "",
        quantity: "",
        low_stock_limit: "10",
      });
      refetch();
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("stock").delete().eq("id", id);

    if (error) {
      toast({ title: "Error", description: "Failed to delete stock item", variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Stock item deleted successfully" });
      refetch();
    }
  };

  const handleUpdate = async () => {
    if (!editStock) return;

    const { error } = await supabase
      .from("stock")
      .update({
        item_name: editStock.item_name,
        quantity: editStock.quantity,
        low_stock_limit: editStock.low_stock_limit,
      })
      .eq("id", editStock.id);

    if (error) {
      toast({ title: "Error", description: "Failed to update stock item", variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Stock item updated successfully" });
      setEditStock(null);
      refetch();
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-card p-6 rounded-lg border border-border">
        <h2 className="text-2xl font-semibold mb-4">Add Stock Item</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label>Item Name</Label>
              <Input
                required
                value={formData.item_name}
                onChange={(e) => setFormData({ ...formData, item_name: e.target.value })}
              />
            </div>
            <div>
              <Label>Quantity</Label>
              <Input
                type="number"
                required
                min="0"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
              />
            </div>
            <div>
              <Label>Low Stock Limit</Label>
              <Input
                type="number"
                required
                min="0"
                value={formData.low_stock_limit}
                onChange={(e) => setFormData({ ...formData, low_stock_limit: e.target.value })}
              />
            </div>
          </div>

          <Button type="submit" className="w-full">+ Add Stock Item</Button>
        </form>
      </div>

      {lowStockCount > 0 && (
        <div className="bg-destructive/10 border border-destructive/30 p-4 rounded-lg">
          <p className="text-destructive font-semibold">⚠️ Low Stock Items: {lowStockCount}</p>
        </div>
      )}

      <div className="bg-card p-6 rounded-lg border border-border">
        <h2 className="text-2xl font-semibold mb-4">Stock Inventory</h2>
        <div className="space-y-3">
          {stock.map((item) => {
            const isLowStock = item.quantity < item.low_stock_limit;
            return (
              <div
                key={item.id}
                className={cn(
                  "flex items-center justify-between p-4 rounded-lg border",
                  isLowStock ? "bg-red-500/10 border-red-500/30" : "bg-background border-border"
                )}
              >
                <div>
                  <h3 className="font-semibold">{item.item_name}</h3>
                  <p className="text-sm text-muted-foreground">
                    Quantity: {item.quantity} | Low Limit: {item.low_stock_limit}
                  </p>
                  {isLowStock && (
                    <p className="text-sm text-destructive font-semibold">⚠️ Low Stock</p>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button size="icon" variant="ghost" onClick={() => setEditStock(item)}>
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="text-destructive"
                    onClick={() => handleDelete(item.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Edit Dialog */}
      <Dialog open={!!editStock} onOpenChange={() => setEditStock(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Stock Item</DialogTitle>
          </DialogHeader>
          {editStock && (
            <div className="space-y-4">
              <div>
                <Label>Item Name</Label>
                <Input
                  value={editStock.item_name}
                  onChange={(e) => setEditStock({ ...editStock, item_name: e.target.value })}
                />
              </div>
              <div>
                <Label>Quantity</Label>
                <Input
                  type="number"
                  min="0"
                  value={editStock.quantity}
                  onChange={(e) => setEditStock({ ...editStock, quantity: parseInt(e.target.value) })}
                />
              </div>
              <div>
                <Label>Low Stock Limit</Label>
                <Input
                  type="number"
                  min="0"
                  value={editStock.low_stock_limit}
                  onChange={(e) => setEditStock({ ...editStock, low_stock_limit: parseInt(e.target.value) })}
                />
              </div>
              <Button onClick={handleUpdate} className="w-full">Save Changes</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
