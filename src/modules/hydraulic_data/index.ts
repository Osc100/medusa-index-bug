import { Module } from "@medusajs/framework/utils";
import HydraulicDataService from "./service";

export const HYDRAULIC_DATA_MODULE = "hydraulic_data";

export default Module(HYDRAULIC_DATA_MODULE, {
	service: HydraulicDataService,
});
