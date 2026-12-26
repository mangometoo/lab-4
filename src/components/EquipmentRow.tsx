// อุปกรณ์หนึ่งแถว (หน้าตาจาก Lab 3 ให้ไว้ ปุ่มยังกดไม่ได้ผล)
//
// CP3
//   - useMutation 3 ตัว: borrow, giveBack, remove (return เป็นคำสงวน ตั้งชื่อตัวแปรไม่ได้)
//     mutationFn เรียกฟังก์ชันจาก ../api
//     onSuccess คืนผลของ queryClient.invalidateQueries({ queryKey: ["items"] })
//   - ใส่ onClick ให้ปุ่ม เช่น onClick={() => borrow.mutate(item.id)}
//     และ disabled ระหว่างที่ isPending
//   - ผิดพลาดให้แสดง <span role="alert">ข้อความจาก server</span> ในแถวนี้
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { borrowRequest, removeRequest, returnRequest } from "../api";
import type { Equipment } from "../types";
import { USER_ID } from "../user";
import "./EquipmentRow.css";

interface RowProps {
  item: Equipment;
}

export function EquipmentRow({ item }: RowProps) {
  const free = item.status === "available";
  const queryClient = useQueryClient();
  const borrow = useMutation({
    mutationFn: (id: number) => borrowRequest(id, USER_ID),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["items"] }),
  });
  const giveBack = useMutation({
    mutationFn: returnRequest,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["items"] }),
  });
  const remove = useMutation({
    mutationFn: removeRequest,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["items"] }),
  });

  return (
    <li className={free ? "row free" : "row busy"}>
      {item.name} · {free ? "ว่าง" : `${item.borrowedBy ?? "-"}ยืม`}
      {free ? (
        <button type="button" onClick={() => borrow.mutate(item.id)} disabled={borrow.isPending}>
          ยืม
        </button>
      ) : (
        <button type="button" onClick={() => giveBack.mutate(item.id)} disabled={giveBack.isPending}>
          คืน
        </button>
      )}
      <button type="button" onClick={() => remove.mutate(item.id)} disabled={remove.isPending}>
        ลบ
      </button>
      {borrow.error ? <span role="alert">{borrow.error.message}</span> : null}
      {giveBack.error ? <span role="alert">{giveBack.error.message}</span> : null}
      {remove.error ? <span role="alert">{remove.error.message}</span> : null}
    </li>
  );
}
