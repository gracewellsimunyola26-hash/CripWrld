import { useState } from 'react'
import './App.css'

const icons = {
  home: <><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M9.5 20v-6h5v6"/></>,
  compass: <><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.1 4.9-4.9 2.1 2.1-4.9 4.9-2.1Z"/></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z"/><path d="M10 21h4"/></>,
  message: <><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z"/><path d="M8 9h8M8 13h5"/></>,
  search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
  plus: <><path d="M12 5v14M5 12h14"/></>,
  image: <><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 15-5-5L5 20"/></>,
  smile: <><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/></>,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>,
  comment: <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z"/>,
  share: <><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/></>,
  more: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
  send: <><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></>,
  video: <><rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3Z"/></>,
  phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.63a2 2 0 0 1-.45 2.11L8 9.75a16 16 0 0 0 6 6l1.29-1.29a2 2 0 0 1 2.11-.45c.85.3 1.73.51 2.63.63A2 2 0 0 1 22 16.92Z"/>,
}

function Icon({ name, size = 20, filled = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  )
}

const initialPosts = [
  {
    id: 1,
    name: 'Maya Rivers',
    handle: '@mayarivers',
    time: '12m',
    avatar: 'MR',
    color: 'violet',
    text: 'Late night sessions in the studio. This one is coming together different.',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1000&q=85',
    likes: 248,
    comments: 32,
  },
  {
    id: 2,
    name: 'Jaylen Cole',
    handle: '@jaylenc',
    time: '38m',
    avatar: 'JC',
    color: 'orange',
    text: 'Who is pulling up to the rooftop event Friday? The lineup is heavy.',
    image: null,
    likes: 96,
    comments: 18,
  },
]

const contacts = [
  { name: 'Maya Rivers', avatar: 'MR', color: 'violet', status: 'Online', active: true },
  { name: 'Damon West', avatar: 'DW', color: 'blue', status: '2m ago' },
  { name: 'Zoe Kim', avatar: 'ZK', color: 'pink', status: 'Online', active: true },
  { name: 'Ty Banks', avatar: 'TB', color: 'green', status: '18m ago' },
]

function App() {
  const [posts, setPosts] = useState(initialPosts)
  const [draft, setDraft] = useState('')
  const [liked, setLiked] = useState({})
  const [selectedChat, setSelectedChat] = useState(contacts[0])
  const [chatDraft, setChatDraft] = useState('')
  const [messages, setMessages] = useState([
    { id: 1, from: 'them', text: 'That mix sounds crazy. Send it over!' },
    { id: 2, from: 'me', text: 'Dropping it in 5.' },
  ])

  const publishPost = () => {
    if (!draft.trim()) return
    setPosts([{ id: Date.now(), name: 'Alex Morgan', handle: '@alexmorgan', time: 'Now', avatar: 'AM', color: 'orange', text: draft.trim(), image: null, likes: 0, comments: 0 }, ...posts])
    setDraft('')
  }

  const sendMessage = () => {
    if (!chatDraft.trim()) return
    setMessages([...messages, { id: Date.now(), from: 'me', text: chatDraft.trim() }])
    setChatDraft('')
  }

  const toggleLike = (id) => {
    setLiked((current) => ({ ...current, [id]: !current[id] }))
  }

  return (
    <div className="app-shell">
      <aside className="left-sidebar">
        <button className="brand" aria-label="CripWrld home">
          <span className="brand-mark">C</span>
          <span>CripWrld</span>
        </button>

        <nav className="main-nav" aria-label="Main navigation">
          <button className="nav-item active"><Icon name="home" /><span>Home</span></button>
          <button className="nav-item"><Icon name="compass" /><span>Explore</span></button>
          <button className="nav-item"><Icon name="bell" /><span>Notifications</span><b className="nav-badge">3</b></button>
          <button className="nav-item"><Icon name="message" /><span>Messages</span></button>
        </nav>

        <button className="create-button" onClick={() => document.querySelector('.composer textarea')?.focus()}>
          <Icon name="plus" size={18} /> Create
        </button>

        <div className="profile-card">
          <span className="avatar orange">AM</span>
          <div><strong>Alex Morgan</strong><small>@alexmorgan</small></div>
          <button aria-label="Profile options"><Icon name="more" /></button>
        </div>
      </aside>

      <main className="feed">
        <header className="feed-header">
          <h1>Home</h1>
          <div className="search"><Icon name="search" size={18} /><input aria-label="Search" placeholder="Search CripWrld" /></div>
        </header>

        <section className="composer" aria-label="Create post">
          <span className="avatar orange">AM</span>
          <div className="composer-body">
            <textarea value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="What's happening?" />
            <div className="composer-actions">
              <div>
                <button aria-label="Add image"><Icon name="image" size={19} /></button>
                <button aria-label="Add emoji"><Icon name="smile" size={19} /></button>
              </div>
              <button className="post-button" onClick={publishPost} disabled={!draft.trim()}>Post</button>
            </div>
          </div>
        </section>

        <div className="feed-list">
          {posts.map((post) => (
            <article className="post" key={post.id}>
              <span className={`avatar ${post.color}`}>{post.avatar}</span>
              <div className="post-body">
                <div className="post-meta">
                  <div><strong>{post.name}</strong><span>{post.handle}</span><span>· {post.time}</span></div>
                  <button aria-label="Post options"><Icon name="more" /></button>
                </div>
                <p>{post.text}</p>
                {post.image && <img className="post-image" src={post.image} alt="Artist performing under stage lights" />}
                <div className="post-actions">
                  <button><Icon name="comment" size={18} /><span>{post.comments}</span></button>
                  <button className={liked[post.id] ? 'liked' : ''} onClick={() => toggleLike(post.id)}>
                    <Icon name="heart" size={18} filled={liked[post.id]} /><span>{post.likes + (liked[post.id] ? 1 : 0)}</span>
                  </button>
                  <button><Icon name="share" size={18} /><span>Share</span></button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      <aside className="right-sidebar">
        <section className="chat-panel">
          <header className="chat-header">
            <div>
              <span className={`avatar small ${selectedChat.color}`}>{selectedChat.avatar}</span>
              <div><strong>{selectedChat.name}</strong><small><i /> {selectedChat.status}</small></div>
            </div>
            <div>
              <button aria-label="Start video call"><Icon name="video" size={18} /></button>
              <button aria-label="Start phone call"><Icon name="phone" size={17} /></button>
            </div>
          </header>

          <div className="messages">
            {messages.map((message) => <div className={`message ${message.from}`} key={message.id}>{message.text}</div>)}
          </div>

          <div className="chat-input">
            <button aria-label="Add image"><Icon name="plus" size={18} /></button>
            <input value={chatDraft} onChange={(event) => setChatDraft(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && sendMessage()} placeholder="Write a message..." />
            <button className="send-button" aria-label="Send message" onClick={sendMessage}><Icon name="send" size={17} /></button>
          </div>
        </section>

        <section className="contacts">
          <h2>Messages</h2>
          {contacts.map((contact) => (
            <button className={selectedChat.name === contact.name ? 'contact active' : 'contact'} key={contact.name} onClick={() => setSelectedChat(contact)}>
              <span className={`avatar small ${contact.color}`}>{contact.avatar}{contact.active && <i />}</span>
              <div><strong>{contact.name}</strong><small>{contact.status}</small></div>
            </button>
          ))}
        </section>
      </aside>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        <button className="active"><Icon name="home" /></button>
        <button><Icon name="compass" /></button>
        <button className="mobile-create"><Icon name="plus" /></button>
        <button><Icon name="bell" /></button>
        <button><Icon name="message" /></button>
      </nav>
    </div>
  )
}

export default App
