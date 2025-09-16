export function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-10 text-sm text-slate-600 dark:text-slate-400 flex flex-col md:flex-row gap-4 md:items-center justify-between">
        <p>&copy; {new Date().getFullYear()} KMRL DocFlow. All rights reserved.</p>
        <p className="text-xs">Prototype interface for document intelligence platform.</p>
      </div>
    </footer>
  );
}
