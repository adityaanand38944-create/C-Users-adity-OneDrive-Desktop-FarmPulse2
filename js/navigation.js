<!-- Navigation -->
    <nav class="fixed top-0 w-full z-50 glass-nav">
        <div class="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
            <div class="flex items-center space-x-3 cursor-pointer" onclick="showPage('home')">
                <div class="logo-symbol">
                    <div class="icon-stack">
                        <i class="fas fa-heart text-white text-xl"></i>
                        <i class="fas fa-leaf text-[12px] absolute -top-1 -right-1 text-yellow-200"></i>
                        <i class="fas fa-wave-square text-[10px] absolute mt-1 opacity-50"></i>
                    </div>
                </div>
                <div>
                    <span class="text-2xl font-black text-green-900 tracking-tighter block leading-none">FarmPulse</span>
                    <span class="text-[10px] font-bold text-orange-600 uppercase tracking-widest leading-none">Vitality In Every Harvest</span>
                </div>
            </div>
            
            <div class="flex space-x-4 md:space-x-8 font-bold text-slate-700 overflow-x-auto no-scrollbar">
                <button onclick="showPage('home')" class="hover:text-green-700 transition whitespace-nowrap">Home</button>
                <button onclick="showPage('features-hub')" class="hover:text-green-700 transition whitespace-nowrap">Features Hub</button>
                <button onclick="showPage('future')" class="hover:text-green-700 transition whitespace-nowrap">Future Vision</button>
                <button onclick="showPage('privacy')" class="hover:text-green-700 transition whitespace-nowrap">Privacy</button>
                <button onclick="showPage('contact')" class="hover:text-green-700 transition whitespace-nowrap">Contact</button>
            </div>
        </div>
    </nav>