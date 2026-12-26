export function isMentor(user) {
  return user?.role === "MENTOR";
}

export function isAdmin(user) {
  return user?.role === "ADMIN";
}