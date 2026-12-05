import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10분
const RATE_LIMIT_MAX = 5;
const rateLimitMap = new Map<string, number[]>();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip") ?? "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);

  // 오래된 항목 정리
  if (rateLimitMap.size > 1000) {
    for (const [key, list] of rateLimitMap) {
      if (list.every((ts) => now - ts >= RATE_LIMIT_WINDOW_MS)) {
        rateLimitMap.delete(key);
      }
    }
  }
  return false;
}

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed = await req.json();
    if (!parsed || typeof parsed !== "object") {
      return NextResponse.json(
        { message: "잘못된 요청 형식입니다." },
        { status: 400 }
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { message: "잘못된 JSON 요청입니다." },
      { status: 400 }
    );
  }

  // 스팸 봇 차단: 숨겨진 함정 필드(company)가 채워져 있으면 봇으로 간주
  if (typeof body.company === "string" && body.company.trim().length > 0) {
    return NextResponse.json({ message: "ok" }, { status: 200 });
  }

  // IP 기반 요청 빈도 제한
  if (isRateLimited(getClientIp(req))) {
    return NextResponse.json(
      { message: "요청이 너무 많습니다. 잠시 후 다시 시도해주세요." },
      { status: 429 }
    );
  }

  const name = typeof body.name === "string" ? sanitizeHeader(body.name) : "";
  const phone = typeof body.phone === "string" ? sanitizeHeader(body.phone) : "";
  const email = typeof body.email === "string" ? sanitizeHeader(body.email) : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !phone || !email || !message) {
    return NextResponse.json(
      { message: "필수 항목이 비어 있습니다." },
      { status: 400 }
    );
  }

  if (
    name.length > 100 ||
    phone.length > 40 ||
    email.length > 254 ||
    message.length > 5000
  ) {
    return NextResponse.json(
      { message: "입력 길이가 허용 범위를 초과했습니다." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { message: "올바른 이메일 주소 형식이 아닙니다." },
      { status: 400 }
    );
  }

  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;
  if (!emailUser || !emailPass) {
    console.error("EMAIL_USER or EMAIL_PASS environment variable is missing.");
    return NextResponse.json(
      { message: "메일 서버 설정이 완료되지 않았습니다." },
      { status: 500 }
    );
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: emailUser,
      pass: emailPass,
    },
  });

  try {
    await transporter.sendMail({
      from: `"SWINGBY Website" <${emailUser}>`,
      to: emailUser,
      replyTo: email,
      subject: `[SWINGBY PROJECT] ${name}님으로부터의 문의`,
      text: `이름: ${name}\n연락처: ${phone}\n이메일: ${email}\n\n내용:\n${message}`,
    });

    return NextResponse.json(
      { message: "성공적으로 보냈습니다." },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "메일 전송에 실패했습니다." },
      { status: 500 }
    );
  }
}
