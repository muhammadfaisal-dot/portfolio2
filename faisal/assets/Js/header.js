document.addEventListener("DOMContentLoaded", () => {
  const headerHTML = `
    <header class="fixed top-8 left-0 right-0 z-50 flex justify-center px-2">
       <nav class="glass-nav flex items-center justify-between px-6 w-full max-w-md rounded-xl">
            <div class="text-3xl font-black italic pt-2 "><a href="index.html"><img src="assets/img/faisal-logo.svg" alt=""></a></div>
            <ul class="flex space-x-5 text-[12px] font-bold uppercase tracking-[0.2em] text-gray-400">
                <li class="hover:text-white cursor-pointer"><a href="resume.html">Resume</a></li>
                <li class="hover:text-white cursor-pointer"><a href="projects.html">Work</a></li>
                <li class="hover:text-white cursor-pointer"><a href="about.html">Casefile</a></li>
            </ul>
            <button  class="bg-white text-[#0092FD]  px-3 py-2.5 text-[12px] font-bold uppercase tracking-widest rounded-lg transition-all duration-300 hover:bg-white hover:shadow-[0_0_25px_5px_rgba(1,91,183,0.6)] active:scale-95"><a href="contact.html">Let's Talk</a></button>
        </nav>
    </header>
  `;

  document.body.insertAdjacentHTML("afterbegin", headerHTML);
});

// Right-click disable karne ke liye
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
    });

    // Keyboard shortcuts block karne ke liye (Ctrl+C, Ctrl+U, Ctrl+S)
    document.onkeydown = function(e) {
        if (e.ctrlKey && 
            (e.keyCode === 67 || // Ctrl+C
             e.keyCode === 85 || // Ctrl+U (View Source)
             e.keyCode === 83 || // Ctrl+S (Save)
             e.keyCode === 73)) { // Ctrl+Shift+I (Inspect)
            return false;
        }
    };
