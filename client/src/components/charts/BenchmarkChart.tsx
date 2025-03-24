import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

interface BenchmarkChartProps {
  data: {
    industry: string;
    categories: string[];
    values: {
      industry: number[];
      average: number[];
    };
  };
  userScores: number[];
}

export function BenchmarkChart({ data, userScores }: BenchmarkChartProps) {
  // Format the data for Recharts
  const chartData = data.categories.map((category, index) => ({
    name: category,
    Industry: data.values.industry[index],
    Average: data.values.average[index],
    YourScore: userScores[index] || 0
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={chartData}
        layout="vertical"
        margin={{
          top: 5,
          right: 30,
          left: 20,
          bottom: 5
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" domain={[0, 100]} />
        <YAxis dataKey="name" type="category" width={100} />
        <Tooltip />
        <Legend />
        <Bar dataKey="YourScore" fill="hsl(var(--chart-1))" />
        <Bar dataKey="Industry" fill="hsl(var(--chart-2))" />
        <Bar dataKey="Average" fill="hsl(var(--chart-3))" />
      </BarChart>
    </ResponsiveContainer>
  );
}
