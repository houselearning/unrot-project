let engine;
let chatBox = document.getElementById("chatBox");
let input = document.getElementById("userInput");
let sendBtn = document.getElementById("sendBtn");

async function initAI() {
  engine = await webllm.createWebWorkerEngine(
    new Worker("https://cdn.jsdelivr.net/npm/webllm/dist/worker.js"),
    {
      model: "Qwen/Qwen2.5-1.5B-Instruct",
      quantization: "q4f16_1"
    }
  );

  addMessage("AI", "Hello! I'm your Un‑Rot Coach. How can I help you rebuild your focus today?");
}

function addMessage(sender, text) {
  let div = document.createElement("div");
  div.className = sender === "AI" ? "ai-msg" : "user-msg";
  div.textContent = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

sendBtn.onclick = async () => {
  let msg = input.value.trim();
  if (!msg) return;

  addMessage("You", msg);
  input.value = "";

  const reply = await engine.chat.completions.create({
    messages: [{ role: "user", content: msg }]
  });

  addMessage("AI", reply.choices[0].message.content);
};

initAI();
