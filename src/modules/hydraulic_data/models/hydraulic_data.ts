import { model } from "@medusajs/framework/utils";

export const HydraulicData = model.define(
	{
		tableName: "hydraulic_data",
		name: "hydraulic_data",
	},
	{
		id: model.id().primaryKey(),

		height: model.float(),
		inner_diameter: model.float(),
		outer_diameter: model.float(),

		measurement_unit: model.enum(["mm", "inch"]).default("inch"),
	},
);
