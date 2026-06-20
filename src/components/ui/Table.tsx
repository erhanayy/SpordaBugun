import React from 'react';

export function Table({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="w-full text-sm text-left">
        {children}
      </table>
    </div>
  );
}

export function TableHead({ children }: { children: React.ReactNode }) {
  return (
    <thead className="text-xs text-gray-500 uppercase bg-gray-50/50 border-b border-gray-100">
      {children}
    </thead>
  );
}

export function TableRow({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return (
    <tr className={`border-b border-gray-50 hover:bg-gray-50/50 transition-colors ${className}`}>
      {children}
    </tr>
  );
}

export function TableHeader({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return (
    <th className={`px-6 py-4 font-semibold ${className}`}>
      {children}
    </th>
  );
}

export function TableCell({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return (
    <td className={`px-6 py-4 text-gray-600 ${className}`}>
      {children}
    </td>
  );
}
