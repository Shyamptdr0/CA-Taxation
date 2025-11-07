import { NextResponse } from "next/server";

export async function POST(req) {
	const body = await req.json();

	await fetch(process.env.GSHEET_WEBHOOK_URL, {
		method: "POST",
		body: JSON.stringify(body),
		headers: { "Content-Type": "application/json" },
	});

	return NextResponse.json({ success: true });
}
