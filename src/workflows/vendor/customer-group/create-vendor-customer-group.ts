import {
    createWorkflow,
    WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import { WorkflowName } from "../../../enums/workflow.enum";
import { createCustomerGroupsWorkflow } from "@medusajs/medusa/core-flows";
import { linkVendorCustomerGroupStep } from "./steps/link-vendor-customer-group";

type WorkflowInput = {
    vendor_id: string;
    name: string;
    metadata: Record<string, any> | null;
};

export const createVendorCustomerGroupWorkflow = createWorkflow(
    WorkflowName.CREATE_VENDOR_CUSTOMER_GROUP,
    function (input: WorkflowInput) {
        const createdCustomerGroups =
            createCustomerGroupsWorkflow.runAsStep({
                input: {
                    customersData: [{
                        name: input.name,
                        metadata: input.metadata,
                    }]
                },
            });

        const customerGroup = createdCustomerGroups[0];

        linkVendorCustomerGroupStep({
            vendor_id: input.vendor_id,
            customer_group_id: customerGroup.id,
        });

        return new WorkflowResponse({
            customer_group: customerGroup,
        });
    }
);