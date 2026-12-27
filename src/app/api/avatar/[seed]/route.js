import multiavatar from "@multiavatar/multiavatar/esm";
import { getCurrentUser } from "@/features/auth/lib/auth";
import { isValidAvatarSeed } from "@/lib/avatar";

export async function GET(_request, { params }) {
  const user = await getCurrentUser();
  if (!user) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { seed } = await params;
  if (!isValidAvatarSeed(seed)) {
    return new Response("Invalid avatar seed", { status: 400 });
  }

  const svg = multiavatar(seed);

  return new Response(svg, {
    status: 200,
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "private, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
