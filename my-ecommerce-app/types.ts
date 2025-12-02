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
  specifications: object;
  features: string[];
  createdAt: string;
  updatedAt: string;
};
