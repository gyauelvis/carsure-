
export interface TransferTokenPayload {
    ccvrId: string;
    vin: string;
    vehicleId: string;
    ownerEmail: string;
    ownerName: string;
    type: 'ownership_transfer';
}