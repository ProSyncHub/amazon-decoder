export async function POST(req: Request) {
  try {
    const body = await req.json();

    const url = body.url;

    const apiKey =
      process.env.RAINFOREST_API_KEY;

    const apiUrl = `https://api.rainforestapi.com/request?api_key=${apiKey}&type=product&url=${encodeURIComponent(
      url
    )}`;

    const response = await fetch(
      apiUrl
    );

    const data =
      await response.json();

    return Response.json(data);
  } catch (error) {
    console.log(error);

    return Response.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}