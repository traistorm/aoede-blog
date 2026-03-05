import {
    LineChart, Line, XAxis, YAxis, Tooltip,
    ResponsiveContainer, CartesianGrid,
} from 'recharts';

export function CompareLineChart({ data }) {
    return (
        <ResponsiveContainer width="100%" height={260}>
            <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line dataKey="orders" stroke="#22c55e" strokeWidth={2} />
                <Line dataKey="revenue" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
        </ResponsiveContainer>
    );
}
