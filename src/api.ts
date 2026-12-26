// ทุกฟังก์ชันที่คุยกับ API อยู่ไฟล์นี้ที่เดียว component ไม่เรียก fetch เอง
import type { Equipment } from "./types";

export async function getItems(): Promise<Equipment[]> {
  const res = await fetch("/api/items");
  if (!res.ok) {
    throw new Error(`โหลดไม่สำเร็จ (${res.status})`);
  }
  return (await res.json()) as Equipment[];
}

async function checkResponse(res: Response): Promise<void> {
  if (res.ok) return;

  const body: unknown = await res.json();
  if (
    typeof body === "object" &&
    body !== null &&
    "message" in body &&
    typeof body.message === "string"
  ) {
    throw new Error(body.message);
  }
  throw new Error(`คำขอไม่สำเร็จ (${res.status})`);
}

export async function addRequest(name: string): Promise<Equipment> {
  const res = await fetch("/api/items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });
  await checkResponse(res);
  return (await res.json()) as Equipment;
}

export async function borrowRequest(id: number, userId: string): Promise<void> {
  const res = await fetch(`/api/items/${id}/borrow`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId }),
  });
  await checkResponse(res);
}

export async function returnRequest(id: number): Promise<void> {
  const res = await fetch(`/api/items/${id}/return`, { method: "POST" });
  await checkResponse(res);
}

export async function removeRequest(id: number): Promise<void> {
  const res = await fetch(`/api/items/${id}`, { method: "DELETE" });
  await checkResponse(res);
}
