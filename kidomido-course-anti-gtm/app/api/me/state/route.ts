import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/server/auth";
import { isDatabaseConfigured, query } from "@/lib/server/db";
import type { CourseState } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ authenticated: false, state: null });
  }

  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ authenticated: false, state: null }, { status: 401 });
  }

  const res = await query<{ state: Partial<CourseState> }>(
    `SELECT state FROM user_course_state WHERE user_id = $1 LIMIT 1`,
    [user.id]
  );

  const saved = res.rows[0]?.state ?? {};

  return NextResponse.json({
    authenticated: true,
    user: {
      email: user.email,
      name: user.name,
      mustSetPassword: user.mustSetPassword,
      ownedCourses: user.ownedCourses,
      extraToolsCourses: user.extraToolsCourses,
    },
    state: {
      completedLessons: Array.isArray(saved.completedLessons) ? saved.completedLessons : [],
      lastVisited: saved.lastVisited,
      quizScores: saved.quizScores ?? {},
      checklists: saved.checklists ?? {},
      notes: saved.notes ?? {},
      foodJournal: Array.isArray(saved.foodJournal) ? saved.foodJournal : [],
      certificateName: typeof saved.certificateName === "string" ? saved.certificateName : user.name,
      hiddenTools: Array.isArray(saved.hiddenTools) ? saved.hiddenTools : [],
      // Strictly server-authoritative from PostgreSQL entitlements:
      ownedCourses: user.ownedCourses,
      extraToolsCourses: user.extraToolsCourses,
    },
  });
}

export async function PUT(req: NextRequest) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Penyimpanan progres sedang dalam pemeliharaan. Progres tetap aman di perangkat ini." },
      { status: 503 }
    );
  }

  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Sesi belum aktif. Silakan masuk terlebih dahulu." }, { status: 401 });
  }

  let body: Partial<CourseState>;
  try {
    body = (await req.json()) as Partial<CourseState>;
  } catch {
    return NextResponse.json(
      { error: "Data progres tidak terbaca. Muat ulang halaman lalu coba lagi." },
      { status: 400 }
    );
  }

  // Strip server-owned fields so client can never self-grant courses
  const sanitized = {
    completedLessons: Array.isArray(body.completedLessons)
      ? body.completedLessons.filter((v): v is string => typeof v === "string").slice(0, 200)
      : [],
    lastVisited: body.lastVisited ?? undefined,
    quizScores: body.quizScores && typeof body.quizScores === "object" ? body.quizScores : {},
    checklists: body.checklists && typeof body.checklists === "object" ? body.checklists : {},
    notes: body.notes && typeof body.notes === "object" ? body.notes : {},
    foodJournal: Array.isArray(body.foodJournal) ? body.foodJournal.slice(0, 200) : [],
    certificateName:
      typeof body.certificateName === "string" ? body.certificateName.slice(0, 120) : "",
    hiddenTools: Array.isArray(body.hiddenTools)
      ? body.hiddenTools.filter((v): v is string => typeof v === "string").slice(0, 50)
      : [],
  };

  await query(
    `INSERT INTO user_course_state (user_id, state, updated_at)
     VALUES ($1, $2::jsonb, NOW())
     ON CONFLICT (user_id) DO UPDATE
     SET state = EXCLUDED.state, updated_at = NOW()`,
    [user.id, JSON.stringify(sanitized)]
  );

  return NextResponse.json({ ok: true });
}
