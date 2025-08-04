import { MedusaService } from "@medusajs/framework/utils";

import { HydraulicData } from "./models/hydraulic_data";

class HydraulicDataService extends MedusaService({
	HydraulicData,
}) {}

export default HydraulicDataService;
