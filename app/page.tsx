import { supabase } from "@/lib/supabase";

export default async function Home() {
    // Fetch locations
    const { data: locations, error: locError } = await supabase
        .from("locations")
        .select("*")
        .limit(5);

    // Fetch location_health
    const { data: healthData, error: healthError } = await supabase
        .from("location_health")
        .select("*");

    if (locError) {
        return <pre className="p-10 text-red-500">{JSON.stringify(locError, null, 2)}</pre>;
    }

    if (healthError) {
        return <pre className="p-10 text-red-500">{JSON.stringify(healthError, null, 2)}</pre>;
    }

    return (
        <div className="p-10">
            <h1 className="text-xl font-bold mb-4">Locations</h1>

            <table className="table-auto border border-gray-300 mb-10">
                <thead>
                <tr>
                    <th>location_id</th>
                    <th>store_code</th>
                    <th>name</th>
                    <th>address</th>
                    <th>city</th>
                    <th>state</th>
                    <th>pin code</th>
                    <th>latitude</th>
                    <th>longitude</th>
                    <th>primary_category</th>
                    <th>phone</th>
                    <th>website</th>
                    <th>average_rating</th>
                    <th>total_reviews</th>
                    <th>is_verified</th>
                    <th>created_at</th>
                </tr>
                </thead>
                <tbody>
                {locations?.map((loc, index) => (
                    <tr key={loc.location_id || index} className="border-t">
                        <td>{loc.location_id}</td>
                        <td>{loc.store_code}</td>
                        <td>{loc.name}</td>
                        <td>{loc.address}</td>
                        <td>{loc.city}</td>
                        <td>{loc.state}</td>
                        <td>{loc.pincode}</td>
                        <td>{loc.latitude}</td>
                        <td>{loc.longitude}</td>
                        <td>{loc.primary_category}</td>
                        <td>{loc.phone}</td>
                        <td>{loc.website}</td>
                        <td>{loc.average_rating}</td>
                        <td>{loc.total_reviews}</td>
                        <td>{loc.is_verified ? "✅" : "❌"}</td>
                        <td>{new Date(loc.created_at).toLocaleString()}</td>
                    </tr>
                ))}
                </tbody>
            </table>

            <h1 className="text-xl font-bold mb-4">Location Health</h1>
            <pre>{JSON.stringify(healthData, null, 2)}</pre>
        </div>
    );
}
