
export default function Footer() {
  return (
    <footer className="mt-12 border-t border-white/6">
      <div className="mx-auto max-w-6xl px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm">© {new Date().getFullYear()} FitFusion. All rights reserved.</div>
        <div className="text-sm text-white/70">Contact: hello@fitfusion.app · +91 90000 00000</div>
      </div>
    </footer>
  );
}

