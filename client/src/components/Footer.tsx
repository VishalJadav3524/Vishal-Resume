import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t py-8 px-6 md:px-12 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
            This portfolio was developed as part of the
            <span className="font-semibold text-foreground">
              Suvidha Foundation International Skill Development Internship
            </span>
          </p>
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
            Made with <Heart className="h-4 w-4 text-red-500 fill-red-500" /> by Vishal Jadav
          </p>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
