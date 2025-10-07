export const decodeVin = async (vin: string) => {
    const response = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/decodevinvalues/${vin}?format=json`);
    if (!response.ok) {
        throw new Error('Failed to fetch data from NHTSA API');
    }
    const data = await response.json();
    console.log("Extracted VIN from NHTSA:", vin);
    if (data?.Results?.length === 0) {
        throw new Error('No data found from NHTSA API');
    }
    const { DisplacementL, TransmissionSpeeds, EngineHP, EngineCylinders, Make, Model, ModelYear, Trim, BodyClass, VehicleType, EngineModel, FuelTypePrimary, TransmissionStyle, PlantCountry, AirBagLocSide } = data.Results[0];
    return {
        make: Make,
        model: Model,
        year: ModelYear,
        trim: Trim,
        bodyClass: BodyClass,
        vehicleType: VehicleType,
        engineModel: EngineModel,
        fuelTypePrimary: FuelTypePrimary,
        transmissionStyle: TransmissionStyle,
        plantCountry: PlantCountry,
        airbagLoc: AirBagLocSide,
        displacementL: DisplacementL,
        engineCylinders: EngineCylinders,
        engineHP: EngineHP,
        transmissionSpeeds: TransmissionSpeeds,
    };
}

export const decodeVIN_VD = async (vin: string) => {
    const url = `https://api.vehicledatabases.com/vin-decode/${vin}`;
    const apiKey = process.env.VIN_DECODER_API_KEY;
    if (!apiKey) {
        throw new Error('VIN Decoder API key is not set');
    }
    const response = await fetch(url, {
        method: 'GET',
        headers: {
            'x-AuthKey': apiKey,
        }
    });

    if (!response.ok) {
        throw new Error('Failed to fetch data from VehicleDatabase API');
    }
    const data = await response.json();
    console.log("Extracted VIN from VehicleDatabase:", vin);
    if (data?.status !== 'success' || !data?.data) {
        throw new Error('No data found from VehicleDatabase API');
    }
    const { make, model, year, trim, body_type, vehicle_type, doors, seating_capacity } = data.data.basic;
    const { cylinders, engine_size, engine_description, engine_capacity, engine_configuration } = data.data.engine;
    const { manufacturer, region, country, plant_city } = data.data.manufacturer;
    const { transmission_style } = data.data.transmission;
    const { others: airbagLoc } = data.data.restraint;
    const { gvwr } = data.data.dimensions;
    const { drive_type, fuel_type, secondary_fuel_type } = data.data.fuel;

    return {
        make,
        model,
        year,
        trim,
        bodyClass: body_type,
        vehicleType: vehicle_type,
        doors,
        seatingCapacity: seating_capacity,
        engineCylinders: cylinders,
        engineSize: engine_size,
        engineModel: engine_description,
        engineCapacity: engine_capacity,
        engineConfiguration: engine_configuration,
        manufacturer,
        region,
        country,
        plantCity: plant_city,
        transmissionStyle: transmission_style,
        airbagLoc,
        gvwr,
        driveType: drive_type,
        fuelTypePrimary: fuel_type,
        fuelTypeSecondary: secondary_fuel_type,
        plantCountry: country,
    };
}

export const decodeVinCombined = async (vin: string) => {
    try {
        console.log("Starting VIN decode for:", vin);

        const [nhtsaResult, vdResult] = await Promise.allSettled([
            decodeVin(vin),
            decodeVIN_VD(vin)
        ]);

        let combinedData: any = {};
        let sources: string[] = [];

        if (nhtsaResult.status === 'fulfilled') {
            combinedData = { ...combinedData, ...nhtsaResult.value };
            sources.push('NHTSA');
            console.log("NHTSA API: Success");
        } else {
            console.warn("NHTSA API failed:", nhtsaResult.reason.message);
        }

        if (vdResult.status === 'fulfilled') {
            combinedData = { ...combinedData, ...vdResult.value };
            sources.push('VehicleDatabase');
            console.log("VehicleDatabase API: Success");
        } else {
            console.warn("VehicleDatabase API failed:", vdResult.reason.message);
        }

        if (sources.length === 0) {
            throw new Error('Both VIN decoder APIs failed. Please check the VIN and try again.');
        }

        const result = {
            ...combinedData,
            _metadata: {
                vin,
                sources,
                timestamp: new Date().toISOString(),
                dataCompleteness: sources.length === 2 ? 'complete' : 'partial'
            }
        };

        console.log(`VIN decode completed using: ${sources.join(' + ')}`);
        return result as CombinedVinData;

    } catch (error) {
        console.error("Error in combined VIN decode:", error);
        throw error;
    }
}

export interface CombinedVinData {
    make?: string;
    model?: string;
    year?: string | number;
    trim?: string;
    bodyClass?: string;
    vehicleType?: string;

    engineModel?: string;
    engineCylinders?: string | number;
    engineHP?: string | number;
    engineSize?: string;
    engineCapacity?: string;
    engineConfiguration?: string;
    displacementL?: string;

    transmissionStyle?: string;
    transmissionSpeeds?: string | number;

    fuelTypePrimary?: string;
    fuelTypeSecondary?: string;
    driveType?: string;

    manufacturer?: string;
    plantCountry?: string;
    country?: string;
    region?: string;
    plantCity?: string;

    doors?: string | number;
    seatingCapacity?: string | number;
    gvwr?: string;

    airbagLoc?: string;

    _metadata?: {
        vin: string;
        sources: string[];
        timestamp: string;
        dataCompleteness: 'complete' | 'partial';
    };
}