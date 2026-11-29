const MODE = process.env.NEXT_PUBLIC_NAVIDAD;

export function navidadActiva() {
  if (MODE === "on") return true;
  if (MODE === "off") return false;

  const now = new Date();
  const month = now.getMonth();
  const day = now.getDate();
  return (month === 10 && day >= 29) || month === 11;
}
