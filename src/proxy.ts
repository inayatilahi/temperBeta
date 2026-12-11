import type { NextRequest } from "next/server";
import { handleSessionProxy } from "@/lib/supabase/middleware";

export async function proxy(request: NextRequest) {
  return handleSessionProxy(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
