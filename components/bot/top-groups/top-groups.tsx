export function TopGroups({ data }) {
    return (
        <ul className="text-sm space-y-2">
            {data.map((g, index) => (
                <li
                    key={g.name}
                    className="flex justify-between items-center"
                >
                    <span className="font-medium">
                        #{index + 1} {g.name}
                    </span>
                    <span className="text-green-600 font-semibold">
                        {g.orders} orders
                    </span>
                </li>
            ))}
        </ul>
    );
}
