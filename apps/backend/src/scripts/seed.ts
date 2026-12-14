import fs from "node:fs";
import path from "node:path";
import type { ExecArgs } from "@medusajs/framework/types";
import {
  ContainerRegistrationKeys,
  Modules,
  ProductStatus,
} from "@medusajs/framework/utils";
import {
  createApiKeysWorkflow,
  createCollectionsWorkflow,
  createInventoryLevelsWorkflow,
  createProductsWorkflow,
  createRegionsWorkflow,
  createSalesChannelsWorkflow,
  createShippingOptionsWorkflow,
  createStockLocationsWorkflow,
  createStoresWorkflow,
  linkSalesChannelsToApiKeyWorkflow,
  linkSalesChannelsToStockLocationWorkflow,
} from "@medusajs/medusa/core-flows";

type Catalogue = {
  shipping: { name: string; priceInr: number };
  collections: {
    slug: string;
    name: string;
    line: string;
    product: {
      slug: string;
      title: string;
      variants: { sku: string; title: string; priceInr: number }[];
    };
  }[];
};

export default async function seed({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const query = container.resolve(ContainerRegistrationKeys.QUERY);
  const link = container.resolve(ContainerRegistrationKeys.LINK);
  const fulfillment = container.resolve(Modules.FULFILLMENT);

  const catalogue = JSON.parse(
    fs.readFileSync(
      path.resolve(__dirname, "../../../storefront/src/content/catalogue.json"),
      "utf8"
    )
  ) as Catalogue;

  const { data: existingRegions } = await query.graph({
    entity: "region",
    fields: ["id", "name"],
  });
  if (existingRegions.some((region) => region.name === "India")) {
    logger.info("India region already exists. Seed left unchanged.");
    return;
  }

  const {
    result: [salesChannel],
  } = await createSalesChannelsWorkflow(container).run({
    input: { salesChannelsData: [{ name: "Default Sales Channel" }] },
  });

  const {
    result: [apiKey],
  } = await createApiKeysWorkflow(container).run({
    input: {
      api_keys: [
        { title: "Storefront", type: "publishable", created_by: "" },
      ],
    },
  });

  await linkSalesChannelsToApiKeyWorkflow(container).run({
    input: { id: apiKey.id, add: [salesChannel.id] },
  });

  const keyFile = path.resolve(__dirname, "../../.data/publishable-key");
  fs.mkdirSync(path.dirname(keyFile), { recursive: true });
  fs.writeFileSync(keyFile, `${apiKey.token}\n`);
  logger.info("Publishable key written to apps/backend/.data/publishable-key");

  await createStoresWorkflow(container).run({
    input: {
      stores: [
        {
          name: "Yatra Incense (test run)",
          supported_currencies: [{ currency_code: "inr", is_default: true }],
          default_sales_channel_id: salesChannel.id,
        },
      ],
    },
  });

  const {
    result: [region],
  } = await createRegionsWorkflow(container).run({
    input: {
      regions: [
        {
          name: "India",
          currency_code: "inr",
          countries: ["in"],
          payment_providers: ["pp_system_default"],
        },
      ],
    },
  });

  const {
    result: [stockLocation],
  } = await createStockLocationsWorkflow(container).run({
    input: {
      locations: [
        {
          name: "PLACEHOLDER warehouse",
          address: { city: "Bengaluru", country_code: "in", address_1: "PLACEHOLDER" },
        },
      ],
    },
  });

  await link.create({
    [Modules.STOCK_LOCATION]: { stock_location_id: stockLocation.id },
    [Modules.FULFILLMENT]: { fulfillment_provider_id: "manual_manual" },
  });

  const fulfillmentSet = await fulfillment.createFulfillmentSets({
    name: "PLACEHOLDER delivery",
    type: "shipping",
    service_zones: [
      {
        name: "India",
        geo_zones: [{ country_code: "in", type: "country" }],
      },
    ],
  });

  await link.create({
    [Modules.STOCK_LOCATION]: { stock_location_id: stockLocation.id },
    [Modules.FULFILLMENT]: { fulfillment_set_id: fulfillmentSet.id },
  });

  await linkSalesChannelsToStockLocationWorkflow(container).run({
    input: { id: stockLocation.id, add: [salesChannel.id] },
  });

  const { data: profiles } = await query.graph({
    entity: "shipping_profile",
    fields: ["id"],
  });
  const shippingProfileId = profiles[0].id as string;

  await createShippingOptionsWorkflow(container).run({
    input: [
      {
        name: "Standard delivery (placeholder, to confirm)",
        price_type: "flat",
        provider_id: "manual_manual",
        service_zone_id: fulfillmentSet.service_zones[0].id,
        shipping_profile_id: shippingProfileId,
        type: {
          label: "Standard delivery (placeholder, to confirm)",
          description: "PLACEHOLDER flat rate",
          code: "placeholder-standard",
        },
        prices: [
          {
            currency_code: "inr",
            region_id: region.id,
            amount: catalogue.shipping.priceInr,
          },
        ],
        rules: [
          { attribute: "enabled_in_store", value: "true", operator: "eq" },
          { attribute: "is_return", value: "false", operator: "eq" },
        ],
      },
    ],
  });

  const { result: collections } = await createCollectionsWorkflow(container).run({
    input: {
      collections: catalogue.collections.map((item) => ({
        title: item.name,
        handle: item.slug,
      })),
    },
  });

  const collectionId = new Map(
    collections.map((item: { handle: string; id: string }) => [item.handle, item.id])
  );

  await createProductsWorkflow(container).run({
    input: {
      products: catalogue.collections.map((item) => ({
        title: item.product.title,
        handle: item.product.slug,
        description: `PLACEHOLDER. ${item.line} Real blend to confirm.`,
        status: ProductStatus.PUBLISHED,
        shipping_profile_id: shippingProfileId,
        collection_id: collectionId.get(item.slug),
        options: [
          {
            title: "Pack",
            values: item.product.variants.map((variant) => variant.title),
          },
        ],
        variants: item.product.variants.map((variant) => ({
          title: variant.title,
          sku: variant.sku,
          manage_inventory: true,
          options: { Pack: variant.title },
          prices: [{ amount: variant.priceInr, currency_code: "inr" }],
        })),
        sales_channels: [{ id: salesChannel.id }],
      })),
    },
  });

  const { data: inventoryItems } = await query.graph({
    entity: "inventory_item",
    fields: ["id"],
  });
  if (inventoryItems.length) {
    await createInventoryLevelsWorkflow(container).run({
      input: {
        inventory_levels: inventoryItems.map((item) => ({
          location_id: stockLocation.id,
          inventory_item_id: item.id,
          stocked_quantity: 1000,
        })),
      },
    });
  }

  logger.info("Seeded India, INR, four collections, placeholder products.");
}
