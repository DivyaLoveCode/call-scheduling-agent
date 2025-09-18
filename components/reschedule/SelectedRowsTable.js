'use client';

export default function SelectedRowsTable({ selectedRows }) {
  if (!selectedRows || !selectedRows.length) {
    return <p className="text-gray-500 italic">No rows selected.</p>;
  }

  return (
    <table className="min-w-full border mt-4">
      <thead>
        <tr className="bg-gray-100">
          <th className="px-4 py-2 border">#</th>
          <th className="px-4 py-2 border">Name</th>
          <th className="px-4 py-2 border">Email</th>
          <th className="px-4 py-2 border">Phone</th>
          <th className="px-4 py-2 border">URL</th>
        </tr>
      </thead>
      <tbody>
        {selectedRows.map((row, idx) => (
          <tr key={row.id || idx} className="border-t">
            <td className="px-4 py-2 border text-center">{idx + 1}</td>
            <td className="px-4 py-2 border">{row.name}</td>
            <td className="px-4 py-2 border">{row.email}</td>
            <td className="px-4 py-2 border">{row.number}</td>
            <td className="px-4 py-2 border">
              <a
                href={row.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline"
              >
                Visit
              </a>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
