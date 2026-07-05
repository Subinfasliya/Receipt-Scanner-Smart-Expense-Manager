import { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Area,
  ComposedChart,
} from "recharts";
import { getExpenseTrend } from "../../utils/expenseAnalytics/expenseAnalytics";
import { useExpenseAnalytics } from "../../hooks/expenseHooks/useExpenseAnalytics";
import Dropdown from "../common/Dropdown";
import { periodOptions } from "../../constants/periodOptions";

const ExpenseTrendChart = () => {
  const [period, setPeriod] = useState("6months");

  const { userExpenses } = useExpenseAnalytics();

  const chartData = useMemo(() => {
    return getExpenseTrend(userExpenses, period);
  }, [userExpenses, period]);

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold">Monthly Expense Trend</h2>

        <div>
          <Dropdown
            options={periodOptions}
            value={period}
            onChange={setPeriod}
          />
        </div>
      </div>

      <div className="w-full h-80">
        <ResponsiveContainer width={"100%"} height={320}>
          <ComposedChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />

            <XAxis dataKey="month" />

            <YAxis tickFormatter={(value) => `₹${value / 1000}K`} />

            <Tooltip formatter={(value) => [`₹${value}`, "Expense"]} />

            <Area
              type="monotone"
              dataKey="expense"
              fill="#8b5cf6"
              fillOpacity={0.08}
              stroke="none"
            />

            <Line
              type="monotone"
              dataKey="expense"
              stroke="#7c3aed"
              strokeWidth={3}
              dot={{ r: 5 }}
              activeDot={{ r: 7 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <p className="text-center font-semibold">
        <span></span> Expenses (₹)
      </p>
    </>
  );
};

export default ExpenseTrendChart;
