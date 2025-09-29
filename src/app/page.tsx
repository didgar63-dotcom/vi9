
import { redirect } from 'next/navigation';

export default function Page() {
  // Redirect root to the luxury page
  redirect('/didgar-luxury');
  return null;
}
