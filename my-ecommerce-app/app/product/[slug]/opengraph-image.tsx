import { ProductType } from "@/types";
import { ImageResponse } from "next/og";

// Image metadata
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

// Image generation
export default async function Image({ params }: { params: { slug: string } }) {
  const { slug } = await params;

  // fetch post information
  const product: ProductType = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/product/${slug}`
  ).then((res) => res.json());

  return new ImageResponse(
    (
      // ImageResponse JSX element
      <div
        style={{
          fontSize: 128,
          background: "white",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {product.name}
      </div>
    )
  );
}
