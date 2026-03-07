import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { StockItem, Bed, Surgery } from "@/hooks/useStaffData";

interface StaffAnalyticsProps {
  stock: StockItem[];
  beds: Bed[];
  surgeries: Surgery[];
}

export const StaffAnalytics = ({ stock, beds, surgeries }: StaffAnalyticsProps) => {
  // Stock data - Bar Chart
  const stockBarData = stock.slice(0, 10).map(item => ({
    name: item.item_name.length > 15 ? item.item_name.substring(0, 15) + "..." : item.item_name,
    quantity: item.quantity,
    limit: item.low_stock_limit,
  }));

  // Beds data - Area Chart by department
  const bedsByDepartment = beds.reduce((acc, bed) => {
    const dept = bed.department;
    if (!acc[dept]) acc[dept] = { department: dept, occupied: 0, available: 0 };
    if (bed.status === "Occupied") acc[dept].occupied++;
    else if (bed.status === "Available") acc[dept].available++;
    return acc;
  }, {} as Record<string, { department: string; occupied: number; available: number }>);
  
  const bedsAreaData = Object.values(bedsByDepartment);

  // Surgery status data - Pie Chart
  const surgeryStatusData = [
    { name: "Pending", value: surgeries.filter(s => s.status === "Pending").length, color: "#8b5cf6" },
    { name: "Ongoing", value: surgeries.filter(s => s.status === "Ongoing").length, color: "#f59e0b" },
    { name: "Success", value: surgeries.filter(s => s.status === "Post-Op (Success)").length, color: "#10b981" },
    { name: "Fatal", value: surgeries.filter(s => s.status === "Post-Op (Fatal)").length, color: "#ef4444" },
  ].filter(item => item.value > 0);

  // Patient trends - Line Chart (mock data based on surgeries over time)
  const surgeryTrends = surgeries.reduce((acc, surgery) => {
    const date = new Date(surgery.surgery_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    if (!acc[date]) acc[date] = { date, count: 0 };
    acc[date].count++;
    return acc;
  }, {} as Record<string, { date: string; count: number }>);
  
  const surgeryLineData = Object.values(surgeryTrends).slice(-7);

  const occupiedBeds = beds.filter(b => b.status === "Occupied").length;
  const successSurgeries = surgeries.filter(s => s.status === "Post-Op (Success)").length;
  const fatalSurgeries = surgeries.filter(s => s.status === "Post-Op (Fatal)").length;

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-foreground mb-6">Analytics Dashboard</h2>
      
      {/* Top Row - Stock and Surgery Trends */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Stock Levels - Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Stock Inventory Levels</CardTitle>
          </CardHeader>
          <CardContent>
            {stock.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No stock data</p>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={stockBarData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(var(--card))", 
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px"
                    }} 
                  />
                  <Legend />
                  <Bar dataKey="quantity" fill="#3b82f6" name="Current Stock" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="limit" fill="#f97316" name="Low Stock Limit" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Surgery Trends - Line Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Surgery Trends (Last 7 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            {surgeryLineData.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No surgery data</p>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={surgeryLineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(var(--card))", 
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px"
                    }} 
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="count" 
                    stroke="#8b5cf6" 
                    strokeWidth={3}
                    name="Surgeries"
                    dot={{ fill: "#8b5cf6", r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row - Beds and Surgery Status */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Bed Occupancy by Department - Area Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Bed Occupancy by Department</CardTitle>
          </CardHeader>
          <CardContent>
            {beds.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No bed data</p>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={bedsAreaData}>
                  <defs>
                    <linearGradient id="occupiedGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.1}/>
                    </linearGradient>
                    <linearGradient id="availableGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="department" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(var(--card))", 
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px"
                    }} 
                  />
                  <Legend />
                  <Area 
                    type="monotone" 
                    dataKey="occupied" 
                    stroke="#f59e0b" 
                    fillOpacity={1}
                    fill="url(#occupiedGradient)"
                    name="Occupied"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="available" 
                    stroke="#10b981" 
                    fillOpacity={1}
                    fill="url(#availableGradient)"
                    name="Available"
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
            <div className="mt-4 text-sm text-muted-foreground">
              Total Beds: {beds.length} | Occupancy Rate: {beds.length > 0 ? ((occupiedBeds / beds.length) * 100).toFixed(1) : 0}%
            </div>
          </CardContent>
        </Card>

        {/* Surgery Status Distribution - Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Surgery Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            {surgeries.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No surgery data</p>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={surgeryStatusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {surgeryStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(var(--card))", 
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px"
                    }} 
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Surgeries:</span>
                <span className="font-semibold">{surgeries.length}</span>
              </div>
              {successSurgeries > 0 && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Success Rate:</span>
                  <span className="font-semibold text-green-500">
                    {((successSurgeries / (successSurgeries + fatalSurgeries)) * 100).toFixed(1)}%
                  </span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
