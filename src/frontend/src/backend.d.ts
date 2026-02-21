import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface backendInterface {
    getBalance(): Promise<bigint>;
    prepareDish(dishName: string): Promise<void>;
    purchaseEquipment(equipmentName: string): Promise<void>;
    serveDish(dishName: string): Promise<void>;
    startRestaurant(): Promise<void>;
}
