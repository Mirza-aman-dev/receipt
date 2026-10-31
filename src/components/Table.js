import React from 'react';
import clsx from 'clsx';

export const Table = ({ children, className }) => (
  <div className="w-full overflow-x-auto">
    <table className={clsx("w-full text-left border-collapse", className)}>
      {children}
    </table>
  </div>
);

export const Thead = ({ children }) => (
  <thead className="bg-surface">
    {children}
  </thead>
);

export const Tbody = ({ children }) => (
  <tbody className="divide-y divide-border">
    {children}
  </tbody>
);

export const Tr = ({ children, className }) => (
  <tr className={clsx("transition-colors hover:bg-surface-container-lowest", className)}>
    {children}
  </tr>
);

export const Th = ({ children, className }) => (
  <th className={clsx("px-4 py-3 label-caps border-b border-border text-onSurface-variant font-semibold", className)}>
    {children}
  </th>
);

export const Td = ({ children, className }) => (
  <td className={clsx("px-4 py-3 text-[14px] text-onSurface align-middle", className)}>
    {children}
  </td>
);
