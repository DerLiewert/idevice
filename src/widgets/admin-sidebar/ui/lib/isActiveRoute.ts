export const isActiveRoute = (pathname: string, url: string) => {
  if (url === "/admin") {
    return pathname === url;
  }

  return pathname === url || pathname.startsWith(`${url}/`);
};