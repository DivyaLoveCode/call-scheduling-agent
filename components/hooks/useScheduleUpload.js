// hooks/useScheduleUpload.js
import { useState, useRef } from 'react';
import * as XLSX from 'xlsx';
import { cleanAndFormatNumber } from '@utils/cleanAndFormatNumber';

export default function useScheduleUpload() {
  const [fileData, setFileData] = useState([]);
  const fileInputRef = useRef(null);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const ext = file.name.split('.').pop().toLowerCase();
    let rows = [];

    if (ext === 'csv' || ext === 'txt') {
      const text = await file.text();
      const lines = text.trim().split('\n');
      rows = lines.slice(1).map(line => {
        const [name, email, number, url] = line.split(',').map(c => c.trim());
        return { name, email, number: cleanAndFormatNumber(number), url };
      });
    } else if (ext === 'xlsx' || ext === 'xls') {
      const data = await file.arrayBuffer();
      const wb = XLSX.read(data, { type: 'array' });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const json = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });

      const [header, ...rowsData] = json;
      rows = rowsData.map(row => {
        const obj = {};
        header.forEach((h, i) => {
          obj[h.toLowerCase().trim()] = (row[i] ?? '').toString().trim();
        });
        return {
          name: obj.name,
          email: obj.email,
          number: cleanAndFormatNumber(obj.number),
          url: obj.url
        };
      });
    } else {
      alert('Unsupported file type. Use CSV, TXT, XLS, or XLSX.');
      return;
    }

    setFileData(rows);
  };

  const resetUpload = () => {
    setFileData([]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return { fileData, handleFileUpload, fileInputRef, resetUpload };
}
