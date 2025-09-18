"use client";

import { cn } from "@/lib/utils";


 // Optional: Tailwind merge utility
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function CustomDatePicker(props) {
  return (
    <DatePicker
      {...props}
      className={cn("w-full px-3 py-1 rounded-md border ")}
      
    />
  );
}
