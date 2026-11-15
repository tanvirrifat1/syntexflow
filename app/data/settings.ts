export type Settings = {
  email: string;
  phone: string;
  address: string;
  mapsUrl: string;
  hiring: boolean;
  facebook: string;
  github: string;
  linkedin: string;
  twitter: string;
};

export const defaultSettings: Settings = {
  email: "contact@syntexflow.com",
  phone: "+8801755855543",
  address: "Dhaka, Bangladesh · Serving Global Clients",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Dhaka%2C+Bangladesh",
  hiring: true,
  facebook: "",
  github: "",
  linkedin: "",
  twitter: "",
};
