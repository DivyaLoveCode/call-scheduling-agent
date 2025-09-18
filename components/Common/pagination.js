"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import ReactPaginate from "react-paginate";

export default function Pagination({ totalCount, itemsPerPage = 10, currentPage = 1, onPageChange }) {
  const pageCount = Math.ceil(totalCount / itemsPerPage);

  const handlePageClick = (event) => {
    const newPage = event.selected + 1;
    console.log("🔁 Changing page to", newPage);
    if (onPageChange) onPageChange(newPage);
  };

  return (
    <ReactPaginate
      breakLabel={<span className="px-2 text-gray-500">...</span>}
      nextLabel={
        <span className="flex items-center justify-center w-9 h-9">
          <ChevronRight className="w-5 h-5" />
        </span>
      }
      previousLabel={
        <span className="flex items-center justify-center w-9 h-9">
          <ChevronLeft className="w-5 h-5" />
        </span>
      }
      onPageChange={handlePageClick}
      pageRangeDisplayed={2}
      marginPagesDisplayed={1}
      pageCount={pageCount}
      forcePage={currentPage - 1}
      containerClassName="flex items-center space-x-2 justify-end"
      pageClassName="cursor-pointer"
      pageLinkClassName="flex items-center justify-center w-9 h-9 text-base rounded bg-gray-100 dark:bg-gray-400 text-gray-700 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-500 transition"
      activeLinkClassName="!bg-blue-500 dark:!bg-blue-600 !text-white"
      previousClassName={`rounded bg-gray-200 dark:bg-gray-500 cursor-pointer hover:bg-gray-300 dark:hover:bg-gray-500 ${
        currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
      }`}
      nextClassName={`rounded bg-gray-200 dark:bg-gray-400 cursor-pointer hover:bg-gray-300 dark:hover:bg-gray-500 ${
        currentPage === pageCount ? "opacity-50 cursor-not-allowed" : ""
      }`}
      breakClassName="px-2 text-gray-500"
    />
  );
}
