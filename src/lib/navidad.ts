const MODE = process.env.NEXT_PUBLIC_NAVIDAD;

export function navidadActiva() {
  if (MODE === "on") return true;
  if (MODE === "off") return false;
  return new Date().getMonth() === 11;
}
