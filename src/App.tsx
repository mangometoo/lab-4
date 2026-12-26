import { useEffect, useState } from "react";
import { getItems } from "./api";
import { EquipmentList } from "./components/EquipmentList";
import { listAvailable } from "./domain/borrowRules";
import type { Equipment } from "./types";
//
// CP2 เปลี่ยนเป็น useQuery
//   - ครอบแอปด้วย QueryClientProvider ใน main.tsx ก่อน
//   - ลบ useEffect และ state 3 ตัว ใช้ useQuery({ queryKey: ["items"], queryFn: getItems })
//
// CP3 ใส่ <AddForm /> เหนือบรรทัดสรุป แล้วเขียน mutation ใน AddForm.tsx และ EquipmentRow.tsx

export default function App() {
  const [items, setItems] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getItems()
      .then((result) => {
        if (active) setItems(result);
      })
      .catch((reason: unknown) => {
        if (active) setError(reason instanceof Error ? reason.message : String(reason));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>
      {loading ? (
        <p>กำลังโหลด...</p>
      ) : error ? (
        <p role="alert">{error}</p>
      ) : (
        <>
          <p>
            มีอุปกรณ์ {items.length} รายการ · ว่าง {listAvailable(items).length}
          </p>
          <EquipmentList items={items} />
        </>
      )}
    </main>
  );
}
