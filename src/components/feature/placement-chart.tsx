
'use client';

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, LabelList } from 'recharts';

const placementData = [
  { year: '2016-17', percentage: 78 },
  { year: '2017-18', percentage: 80 },
  { year: '2018-19', percentage: 95 },
  { year: '2019-20', percentage: 75 },
  { year: '2020-21', percentage: 95 },
  { year: '2021-22', percentage: 91.3 },
];

export function PlacementChart() {
  return (
    <div className="h-[400px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={placementData}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis 
            dataKey="year" 
            stroke="hsl(var(--muted-foreground))"
            tickLine={false}
            axisLine={false}
            tick={{ fill: 'hsl(var(--foreground))' }}
          />
          <YAxis 
            stroke="hsl(var(--muted-foreground))"
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value}%`}
            domain={[0, 100]}
            tick={{ fill: 'hsl(var(--foreground))' }}
          />
          <Tooltip
            cursor={{ fill: 'hsl(var(--muted))' }}
            contentStyle={{ 
                backgroundColor: 'hsl(var(--background))', 
                border: '1px solid hsl(var(--border))',
                borderRadius: 'var(--radius)'
            }}
            labelStyle={{ color: 'hsl(var(--foreground))' }}
            formatter={(value: number) => [`${value}%`, 'Placements']}
          />
          <Bar dataKey="percentage" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]}>
             <LabelList 
                dataKey="percentage" 
                position="top" 
                formatter={(value: number) => `${value}%`}
                className="fill-foreground font-medium"
             />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
