import { defineLink } from "@medusajs/framework/utils";
import ProductModule from "@medusajs/medusa/product";
import HydraulicDataModule from "../modules/hydraulic_data";

export default defineLink(
	{
		linkable: ProductModule.linkable.product,
	},
	{
		linkable: HydraulicDataModule.linkable.hydraulicData,
		filterable: ["id", "inner_diameter", "outer_diameter", "height"],
	},
);
