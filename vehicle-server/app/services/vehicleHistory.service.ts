
import { createClient } from 'redis';

const redis = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6381'
});
redis.connect().catch(err => {
    console.error("Failed to connect to Redis:", err);
});


export const vehicleHistoryOutsideGhana = async (vin: string) => {
    try {
        if (!vin) {
            throw new Error('VIN is required to fetch vehicle history');
        }

        const cacheKey = `vehicle-history-vb:${vin}`;
        const cachedData = await redis.get(cacheKey);
        if (cachedData) {
            console.log("Cache hit for vehicle history:");
            return JSON.parse(cachedData);
        }

        const url = `https://api.vehicledatabases.com/vehicle-history/${vin}`;
        const apiKey = process.env.VIN_DECODER_API_KEY;
        if (!apiKey) {
            throw new Error('VIN Decoder API key is not set');
        }


        console.log('api key:', apiKey);
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'x-AuthKey': apiKey,
                'Content-Type': 'application/json',
            }
        });

        console.log('response from VehicleDatabase API:', response.status, response.statusText);

        if (!response.ok) {
            throw new Error('Failed to fetch vehicle history from VehicleDatabase API');
        }
        const data = await response.json();
        console.log("Vehicle history data from VehicleDatabase:", data);
        if (data?.status !== 'success' || !data?.data) {
            throw new Error('No data found from VehicleDatabase API');
        }

        if (data.data) {
            await redis.set(cacheKey, JSON.stringify(data.data), {
                EX: 60 * 60 * 24
            });
            console.log("Cached vehicle history data for VIN:", vin);
        } else {
            console.warn("No vehicle history data found for VIN:", vin);
        }
        return data.data;

    } catch (error) {
        console.error("Error fetching vehicle history outside Ghana:", error);
        throw error;
    }
}