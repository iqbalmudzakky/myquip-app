interface ImageType {
  url: string;
  alt?: string;
  type?: string;
}

export type ProductType = {
  _id: string;
  name: string;
  slug: string;
  description: string;
  excerpt: string;
  price: number;
  tags: string[];
  thumbnail: string;
  images: ImageType[];
  specifications: { name: string; value: string };
  features: string[];
  createdAt: string;
  updatedAt: string;
  isWishlisted: boolean;
};
