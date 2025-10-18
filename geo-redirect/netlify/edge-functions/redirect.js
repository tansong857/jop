export default async (request, context) => {
  const country = context.geo?.country?.code || "ZZ";
  const CN_SITE = "https://sakuracdn.vip";
  const INTL_SITE = "https://sakuranet.io";
  const target = country === "CN" ? CN_SITE : INTL_SITE;
  return Response.redirect(target + new URL(request.url).pathname, 302);
};

export const config = { path: "/*" };