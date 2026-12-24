import type { ApiErrorShape } from "@/src/shared/api/lib/api-error";
import { NextResponse } from "next/server";

export const errorResponse = (error: ApiErrorShape) =>
  NextResponse.json(error, { status: error.statusCode });
