import axios from "axios";

export async function getAmazonProduct(asin: string) {
  const response = await axios.get(
    "https://api.rainforestapi.com/request",
    {
      params: {
        api_key: process.env.RAINFOREST_API_KEY,
        type: "product",
        amazon_domain: "amazon.in",
        asin,
      },
    }
  );

  return response.data.product;
}