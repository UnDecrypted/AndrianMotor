export type Vehicle = {
    id: number;
    slug: string;
    name: string;
    brand: string;
    category: "Motor" | "Mobil";
    year: number;
    price: number;
    transmission: string;
    condition: string;
    status: string;
    image: string;
    images?: string[] | null;
    mileage: string;
    description: string;
    color?: string;
    engine?: string;
    plate_number?: string;
};

export const formatPrice = (price: number) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(price);