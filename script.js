// Ganti dengan URL dan anon key Supabase Anda
const SUPABASE_URL = 'https://your-project-url.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-key';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const messagesDiv = document.getElementById('messages');
const messageInput = document.getElementById('messageInput');
const usernameInput = document.getElementById('username');
const sendButton = document.getElementById('sendButton');

// Fungsi untuk menampilkan pesan
async function loadMessages() {
    const { data, error } = await supabase
        .from('simple_chat')
        .select('*')
        .order('created_at', { ascending: true });

    if (error) {
        console.error('Error loading messages:', error);
        return;
    }

    messagesDiv.innerHTML = '';
    data.forEach(msg => {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message';
        msgDiv.innerHTML = `<strong>${msg.username}:</strong> ${msg.message}`;
        messagesDiv.appendChild(msgDiv);
    });
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// Fungsi untuk mengirim pesan
async function sendMessage() {
    const username = usernameInput.value.trim();
    const message = messageInput.value.trim();

    if (!username || !message) {
        alert('Masukkan nama dan pesan!');
        return;
    }

    const { error } = await supabase
        .from('simple_chat')
        .insert([{ username, message }]);

    if (error) {
        console.error('Error sending message:', error);
        return;
    }

    messageInput.value = '';
    loadMessages();
}

// Event listener
sendButton.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

// Load pesan awal dan subscribe untuk real-time
loadMessages();
supabase
    .channel('messages')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'simple_chat' }, (payload) => {
        loadMessages();
    })
    .subscribe();