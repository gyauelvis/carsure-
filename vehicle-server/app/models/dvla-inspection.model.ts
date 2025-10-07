// import { PrismaClient, DVLAInspection, DVLAInspector } from "../../generated/prisma";

// const prisma = new PrismaClient();

// class DVLAInspectionModel {
//     async createDvlaInspection(data: Omit<DVLAInspection, 'id'>): Promise<DVLAInspection> {
//         return prisma.dVLAInspection.create({
//             data,
//         });
//     }

//     async getDVLAInspectionById(id: string): Promise<DVLAInspection | null> {
//         return prisma.dVLAInspection.findUnique({
//             where: { id },
//         });
//     }

//     async updateDVLAInspection(id: string, data: Partial<DVLAInspection>): Promise<DVLAInspection> {
//         return prisma.dVLAInspection.update({
//             where: { id },
//             data,
//         });
//     }

//     async deleteDVLAInspection(id: string): Promise<DVLAInspection> {
//         return prisma.dVLAInspection.delete({
//             where: { id },
//         });
//     }

//     async getAllDVLAInspections(): Promise<DVLAInspection[]> {
//         return prisma.dVLAInspection.findMany();
//     }
// }



// class DVLAInspectorModel {
//     async createDVLAInspector(data: Omit<DVLAInspector, 'id'>): Promise<DVLAInspector> {
//         return prisma.dVLAInspector.create({
//             data,
//         });
//     }

//     async getDVLAInspectorById(id: string): Promise<DVLAInspector | null> {
//         return prisma.dVLAInspector.findUnique({
//             where: { id },
//         });
//     }

//     async updateDVLAInspector(id: string, data: Partial<DVLAInspector>): Promise<DVLAInspector> {
//         return prisma.dVLAInspector.update({
//             where: { id },
//             data,
//         });
//     }

//     async deleteDVLAInspector(id: string): Promise<DVLAInspector> {
//         return prisma.dVLAInspector.delete({
//             where: { id },
//         });
//     }

//     async getAllDVLAInspectors(): Promise<DVLAInspector[]> {
//         return prisma.dVLAInspector.findMany();
//     }
// }
