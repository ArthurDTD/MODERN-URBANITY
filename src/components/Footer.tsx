/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-24 mb-24">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-extrabold tracking-tighter uppercase mb-8">Urban Edge</h2>
            <p className="text-gray-500 max-w-sm text-sm leading-relaxed mb-8">
              Join our newsletter for early access to drops and exclusive editorial content.
            </p>
            <form className="flex max-w-md" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-transparent border-b border-zinc-800 w-full py-3 text-sm focus:outline-none focus:border-white transition-colors"
              />
              <button className="border-b border-zinc-800 py-3 px-6 text-[10px] font-bold uppercase tracking-[0.2em] hover:border-white hover:text-white transition-all">Join</button>
            </form>
          </div>
          
          <div>
            <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-8 text-zinc-500">Support</h5>
            <ul className="space-y-4 text-[11px] uppercase tracking-wider">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Shipping</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Returns</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Sizing Guide</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-8 text-zinc-500">Social</h5>
            <ul className="space-y-4 text-[11px] uppercase tracking-wider">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Tiktok</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-zinc-900 pt-12 flex flex-col md:flex-row justify-between items-center text-[9px] uppercase tracking-[0.3em] text-zinc-600 gap-6">
          <p>© 2024 Urban Edge Studio. All Rights Reserved.</p>
          <div className="flex space-x-12">
            <a href="#" className="hover:text-zinc-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-zinc-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
