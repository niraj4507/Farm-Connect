export const fmtNpr = (n: number) => `Rs. ${n.toLocaleString('en-IN')}`;

export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export const fmtDateTime = (iso: string) =>
  new Date(iso).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

export function timeLeft(iso: string): string {
  const ms = new Date(iso).getTime() - Date.now();
  if (ms <= 0) return 'Expired';
  const hours = Math.floor(ms / 3600000);
  const mins = Math.floor((ms % 3600000) / 60000);
  if (hours >= 24) return `${Math.floor(hours / 24)}d ${hours % 24}h left`;
  if (hours >= 1) return `${hours}h ${mins}m left`;
  return `${mins}m left`;
}

export function suggestedDiscount(deadlineIso: string): { range: string; percent: [number, number] } {
  const hours = (new Date(deadlineIso).getTime() - Date.now()) / 3600000;
  if (hours > 48) return { range: '5–10%', percent: [5, 10] };
  if (hours >= 24) return { range: '10–20%', percent: [10, 20] };
  return { range: '20–35%', percent: [20, 35] };
}

export const STATUS_LABEL: Record<string, string> = {
  pending_payment: 'Pending Payment', confirmed: 'Confirmed', accepted: 'Accepted by Farmer',
  preparing: 'Preparing', ready_for_pickup: 'Ready for Pickup', delivery_assigned: 'Delivery Assigned',
  picked_up: 'Picked Up', out_for_delivery: 'Out for Delivery', delivered: 'Delivered',
  cancelled: 'Cancelled', rejected: 'Rejected', delivery_failed: 'Delivery Failed',
  refund_initiated: 'Refund Initiated', refunded: 'Refunded',
};

export const STATUS_COLOR: Record<string, string> = {
  pending_payment: 'bg-amber-100 text-amber-800', confirmed: 'bg-blue-100 text-blue-800',
  accepted: 'bg-sky-100 text-sky-800', preparing: 'bg-indigo-100 text-indigo-800',
  ready_for_pickup: 'bg-purple-100 text-purple-800', delivery_assigned: 'bg-cyan-100 text-cyan-800',
  picked_up: 'bg-teal-100 text-teal-800', out_for_delivery: 'bg-lime-100 text-lime-900',
  delivered: 'bg-primary-100 text-primary-800', cancelled: 'bg-gray-200 text-gray-700',
  rejected: 'bg-red-100 text-red-700', delivery_failed: 'bg-orange-100 text-orange-800',
  refund_initiated: 'bg-yellow-100 text-yellow-800', refunded: 'bg-green-100 text-green-800',
};
