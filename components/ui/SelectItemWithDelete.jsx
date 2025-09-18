"use client";
import { SelectItem } from "@components/ui/select";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@components/ui/dropdown-menu";
import { Trash2, MoreHorizontal } from "lucide-react";

export default function SelectItemWithDelete({ value, label, onDelete }) {
  return (
    <div className="flex items-center justify-between px-2">
      <SelectItem value={value} className="flex-1 truncate">
        {label}
      </SelectItem>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button type="button" className="ml-2 p-1 rounded hover:bg-gray-100">
            <MoreHorizontal className="w-4 h-4 text-gray-500" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="z-50">
          <DropdownMenuItem
            onClick={() => onDelete(value)}
            className="text-red-600 cursor-pointer"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
