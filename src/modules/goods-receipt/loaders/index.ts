import { LoaderOptions } from "@medusajs/framework/types";
import { asValue } from "awilix";

export default async function container({ container }: LoaderOptions) {
  container.registerAdd(
    "loaderData",
    asValue({})
  );
}
