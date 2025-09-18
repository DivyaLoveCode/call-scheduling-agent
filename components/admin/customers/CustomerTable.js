'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@components/ui/dropdown-menu';
import { MoreVertical, Edit2, X } from 'lucide-react';

export default function CustomerTable({ customers, onEdit, onDelete }) {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-gray-200 overflow-hidden">
      <Table className="min-w-full border-collapse">
        <TableHeader className="bg-[#f6881f] pointer-events-none">
          <TableRow>
            <TableHead className="border border-gray-200 px-4 py-3 text-sm font-medium text-white">
              Customer / Company Name
            </TableHead>
            <TableHead className="border border-gray-200 px-4 py-3 text-sm font-medium text-white">
              Contact
            </TableHead>
            <TableHead className="border border-gray-200 px-4 py-3 text-sm font-medium text-white">
              Email
            </TableHead>
            <TableHead className="border border-gray-200 px-4 py-3 text-sm font-medium text-white text-right">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {customers.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={4}
                className="text-center text-gray-500 py-6 border border-gray-200"
              >
                No customers found.
              </TableCell>
            </TableRow>
          ) : (
            customers.map((cust) => (
              <TableRow key={cust.id}>
                <TableCell className="border border-gray-200 px-4 py-3">
                  {cust.name}
                </TableCell>
                <TableCell className="border border-gray-200 px-4 py-3">
                  {cust.contact}
                </TableCell>
                <TableCell className="border border-gray-200 px-4 py-3">
                  {cust.email}
                </TableCell>
                <TableCell className="border border-gray-200 px-4 py-3 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="p-2 hover:bg-gray-100 rounded">
                        <MoreVertical size={18} />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-32">
                      <DropdownMenuItem
                        onClick={() => onEdit(cust)}
                        className="text-green-600 hover:bg-green-50 cursor-pointer"
                      >
                        <Edit2 size={14} className="mr-2" /> Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => onDelete(cust.id)}
                        className="text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <X size={14} className="mr-2" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}





/*'use client';
export default function CustomerTable({ customers, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">Customer / Company Name</th>
            <th className="p-2 border">Contact</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.length === 0 ? (
            <tr>
              <td colSpan={4} className="p-4 text-center text-gray-500">
                No customers found.
              </td>
            </tr>
          ) : (
            customers.map((cust) => (
              <tr key={cust.id} className="border-t">
                <td className="p-2 border">{cust.name}</td>
                <td className="p-2 border">{cust.contact}</td>
                <td className="p-2 border">{cust.email}</td>
                <td className="p-2 border">
                  <button
                    onClick={() => onEdit(cust)}
                    className="text-blue-600 hover:underline mr-3"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(cust.id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}*/
