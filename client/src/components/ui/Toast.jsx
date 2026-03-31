export default function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div key={toast.key} className={`toast ${toast.type}`}>
      {toast.msg}
    </div>
  );
}
