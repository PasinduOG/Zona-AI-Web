window.sendChat = async () => {
    const promptBox = document.getElementById("promptBox");
    const sendButton = document.getElementById("sendButton");
    const prompt = promptBox.value.trim();
    const messagesContainer = document.getElementById("messagesContainer");

    if (!prompt) return;

    promptBox.disabled = true;
    sendButton.disabled = true;

    promptBox.value = "";

    const emptyState = document.getElementById("emptyState");
    if (emptyState) {
        emptyState.classList.add("hidden");
    }

    messagesContainer.insertAdjacentHTML("beforeend", `
        <div class="flex gap-3 items-start justify-end">
            <div class="bg-gradient-to-r from-purple-600 via-violet-600 to-fuchsia-600 rounded-2xl rounded-tr-none p-4 max-w-md shadow-lg shadow-purple-500/30">
                <p class="text-white">${prompt}</p>
            </div>
            <div class="w-8 h-8 bg-gradient-to-br from-blue-400 via-purple-400 to-fuchsia-400 rounded-full flex items-center justify-center text-white flex-shrink-0 border border-white/20 shadow-lg">
                👤
            </div>
        </div>
    `);

    messagesContainer.parentElement.scrollTo({
        top: messagesContainer.parentElement.scrollHeight,
        behavior: 'smooth'
    });

    const wrapper = document.createElement("div");
    wrapper.innerHTML = `
        <div class="flex gap-3 items-start" id="loadingSpinner">
            <div class="w-8 h-8 bg-gradient-to-br from-purple-500 via-violet-500 to-fuchsia-500 rounded-full flex items-center justify-center text-white flex-shrink-0 border border-purple-400/30 shadow-lg">
                
            </div>
            <div class="bg-slate-700/50 backdrop-blur-sm rounded-2xl rounded-tl-none p-4 max-w-md border border-purple-500/20 shadow-lg">
                <div class="flex gap-1">
                    <div class="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                    <div class="w-2 h-2 bg-violet-400 rounded-full animate-bounce" style="animation-delay: 0.1s"></div>
                    <div class="w-2 h-2 bg-fuchsia-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
                </div>
            </div>
        </div>
    `;
    const loader = wrapper.firstElementChild;
    messagesContainer.appendChild(loader);

    const res = await fetch(`http://localhost:3000/text`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: prompt })
    });

    const data = await res.json();

    if (data) {
        const convertedMessage = marked.parse(data.message);
        messagesContainer.removeChild(loader);
        messagesContainer.insertAdjacentHTML("beforeend", `
            <div class="flex gap-3 items-start">
                <div class="w-8 h-8 bg-gradient-to-br from-purple-500 via-violet-500 to-fuchsia-500 rounded-full flex items-center justify-center text-white flex-shrink-0 border border-purple-400/30 shadow-lg">
                    <img src="img/logo.svg" alt="logo">
                </div>
                <div class="bg-slate-700/50 backdrop-blur-sm rounded-2xl rounded-tl-none p-4 max-w-md border border-purple-500/20 shadow-lg">
                    <div class="text-gray-100 leading-relaxed [&_p]:mb-3 [&_p:last-child]:mb-0 [&_strong]:text-white [&_strong]:font-semibold [&_em]:text-purple-200 [&_code]:bg-purple-500/20 [&_code]:text-purple-300 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-sm [&_pre]:bg-slate-800/80 [&_pre]:text-gray-100 [&_pre]:p-3 [&_pre]:rounded-lg [&_pre]:overflow-x-auto [&_pre]:my-3 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_ul]:ml-6 [&_ul]:mb-3 [&_ul]:text-gray-100 [&_ol]:ml-6 [&_ol]:mb-3 [&_ol]:text-gray-100 [&_li]:mb-1 [&_h1]:text-white [&_h1]:font-semibold [&_h1]:mt-4 [&_h1]:mb-2 [&_h2]:text-white [&_h2]:font-semibold [&_h2]:mt-4 [&_h2]:mb-2 [&_h3]:text-white [&_h3]:font-semibold [&_h3]:mt-4 [&_h3]:mb-2 [&_h4]:text-white [&_h4]:font-semibold [&_h4]:mt-4 [&_h4]:mb-2 [&_a]:text-purple-400 [&_a]:underline">${convertedMessage}</div>
                </div>
            </div>
        `);
        
        messagesContainer.parentElement.scrollTo({
            top: messagesContainer.parentElement.scrollHeight,
            behavior: 'smooth'
        });
    }

    promptBox.disabled = false;
    sendButton.disabled = false;
    promptBox.focus();
};

document.addEventListener("DOMContentLoaded", () => {
    const promptBox = document.getElementById("promptBox");
    promptBox.addEventListener("keypress", (e) => {
        if (e.key === "Enter" && !promptBox.disabled) {
            sendChat();
        }
    });
});