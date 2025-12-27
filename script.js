// Club card click alert
const clubs = document.querySelectorAll('.club-card');
clubs.forEach(club => {
  club.addEventListener('click', () => {
    alert(`You clicked on ${club.textContent}`);
  });
});

// Chat send button
const sendBtn = document.getElementById('send-btn');
if(sendBtn){
  sendBtn.addEventListener('click', () => {
    const input = document.getElementById('chat-input');
    if(input.value.trim() !== ""){
      const chatWindow = document.getElementById('chat-window');
      const p = document.createElement('p');
      p.textContent = `You: ${input.value}`;
      chatWindow.appendChild(p);
      input.value = "";
    }
  });
}