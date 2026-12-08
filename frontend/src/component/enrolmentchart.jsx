import { PieChart, Pie, Cell, Label } from "recharts";

const data = [
  { name: "Enrolled", value: 78 },
  { name: "Completed", value: 36 },
  { name: "Pending", value: 14 },
];

const COLORS = [
  "#60A5FA",
  "#4ADE80",
  "#FF7A1A",
];

export default function EnrolmentChart() {
  return (
    <div className="bg-[#24104A] border border-[#35245C] rounded-xl p-5">
      <h2 className="text-white text-lg tracking-wider mb-4">
        Enrolment Overview
      </h2>

      <div className="flex justify-center">
        <PieChart width={300} height={250}>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={85}
            innerRadius={60}
            isAnimationActive={false}
          >
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index]} />
            ))}
      <Label
  value="128"
  position="center"
  fill="white"
  fontSize={24}
  fontWeight="bold"
/>
          </Pie>
        </PieChart>
      </div>

      <div className="flex justify-center flex-wrap gap-4 mt-3">
        {data.map((item, index) => (
          <div key={item.name} className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: COLORS[index] }}
            />
            <span className="text-gray-300 text-sm">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
