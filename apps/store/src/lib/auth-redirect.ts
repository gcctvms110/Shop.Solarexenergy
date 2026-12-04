export function getAuthRedirectTarget() {
  const next = new URLSearchParams(window.location.search).get("next");
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.includes("\\")) {
    return "/account";
  }
  return next;
}
