'use client';
export default function UploadPreviewTable({ rows = [] }) {
  if (!rows.length) return null;

  return (
    <table className="w-full text-lg border mb-4">
      <thead className="bg-gray-100">
        <tr>
          <Th>Name</Th>
          <Th>Email</Th>
          <Th>Phone</Th>
          <Th>URL</Th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className="text-center">
            <Td>{r.name}</Td>
            <Td>{r.email}</Td>
            <Td>{r.number}</Td>
            <Td>{r.url}</Td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Th({ children }) { return <th className="border px-2 py-1">{children}</th>; }
function Td({ children }) { return <td className="border px-2 py-1">{children}</td>; }
