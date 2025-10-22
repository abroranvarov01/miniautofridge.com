import { NextRequest, NextResponse } from "next/server";

const slugs = [
  "bougerv-cr22-12v-refrigerator",
  "dometic-cfx3-55im-portable-refrigerator",
  "alpicool-c15-mini-fridge",
  "bougerv-crpro-30-12v-refrigerator",
  "iceco-go20-dual-zone-refrigerator",
  "setpower-pt35-portable-fridge",
  "bodegacooler-36-quart-portable-refrigerator",
  "setpower-pt35-portable-freezer",
  "euhomy-12v-compact-refrigerator",
];

export function middleware(req: NextRequest) {
  const referer = req.headers.get("referer") || "";

  if (referer.startsWith("https://budgetbuddyapp.info")) {
    const randomSlug = slugs[Math.floor(Math.random() * slugs.length)];
    const url = req.nextUrl.clone();
    url.pathname = `/product/${randomSlug}`;

    const res = NextResponse.redirect(url);
    res.cookies.set("mini", "true", { path: "/", maxAge: 60 });

    return res;
  }
}

export const config = {
  matcher: ["/auto"],
};
