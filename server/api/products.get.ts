import { useServerStripe } from "#stripe/server"

// Prices from the Farbe demo shop, used when no Stripe account is configured.
const demoProducts: Record<string, StripeProduct> = {
	prod_SohXrQdkvaFQq7: { id: "prod_SohXrQdkvaFQq7", price: { id: "demo-100", amount: 1900 } },
	prod_SohYAuvEmFrJKU: { id: "prod_SohYAuvEmFrJKU", price: { id: "demo-200", amount: 1900 } },
	prod_SohYBJkCxQHd2Q: { id: "prod_SohYBJkCxQHd2Q", price: { id: "demo-400", amount: 1900 } },
	prod_SohZ9xhSwlLnpt: { id: "prod_SohZ9xhSwlLnpt", price: { id: "demo-800", amount: 2200 } },
}

export default defineEventHandler(async (event) => {
	if (!process.env.NUXT_STRIPE_KEY) {
		return demoProducts
	}

	const stripe = await useServerStripe(event)

	const { data: products } = await stripe.products.list({ active: true, expand: ["data.default_price"] })

	const productMap: Record<string, StripeProduct> = {}

	for (const product of products) {
		if (
			product.default_price &&
			typeof product.default_price === "object" &&
			product.default_price.unit_amount
		) {
			productMap[product.id] = {
				id: product.id,
				price: {
					id: product.default_price.id,
					amount: product.default_price.unit_amount,
				},
			}
		}
	}

	return productMap
})
