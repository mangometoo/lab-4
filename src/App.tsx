import { useQuery } from "@tanstack/react-query";
import { getItems } from "./api";
import { AddForm } from "./components/AddForm";
import { EquipmentList } from "./components/EquipmentList";
import { listAvailable } from "./domain/borrowRules";
//
// CP3 ใส่ <AddForm /> เหนือบรรทัดสรุป แล้วเขียน mutation ใน AddForm.tsx และ EquipmentRow.tsx

export default function App() {
  const query = useQuery({ queryKey: ["items"], queryFn: getItems });

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>
      {query.isPending ? (
        <p>กำลังโหลด...</p>
      ) : query.isError ? (
        <p role="alert">{query.error.message}</p>
      ) : (
        <>
          <AddForm />
          <p>
            มีอุปกรณ์ {query.data.length} รายการ · ว่าง {listAvailable(query.data).length}
          </p>
          <EquipmentList items={query.data} />
        </>
      )}
    </main>
  );
}
