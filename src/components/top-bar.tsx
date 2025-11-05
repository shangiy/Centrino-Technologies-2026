import { Clock, Mail } from 'lucide-react';

export function TopBar() {
  return (
    <div className="bg-gray-100 text-gray-600">
      <div className="container mx-auto flex h-10 items-center justify-between px-4 text-xs md:text-sm">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4" />
          <span>
            Mon-Fri: 8:30 AM – 5:30 PM & Saturday 8.30am – 1:00PM
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Mail className="h-4 w-4" />
          <a
            href="mailto:info@centrino.co.ke"
            className="hover:text-primary"
          >
            info@centrino.co.ke
          </a>
        </div>
      </div>
    </div>
  );
}
