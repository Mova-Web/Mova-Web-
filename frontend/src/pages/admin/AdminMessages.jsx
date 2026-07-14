import { useEffect, useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import { Trash2 } from 'lucide-react';
import { getMessages, markMessageRead, deleteMessage } from '../../api/contact.api';
import { formatDate } from '../../utils/formatCurrency';
import Spinner from '../../components/ui/Spinner';

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getMessages({ limit: 50 });
      setMessages(res.data.data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchMessages(); }, [fetchMessages]);

  const handleOpen = async (msg) => {
    if (!msg.isRead) {
      await markMessageRead(msg.id);
      fetchMessages();
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    try {
      await deleteMessage(id);
      toast.success('Message deleted');
      fetchMessages();
    } catch (err) {
      toast.error('Could not delete message');
    }
  };

  if (loading) return <Spinner full />;

  return (
    <div className="p-8 max-w-3xl">
      <p className="eyebrow mb-2">Support</p>
      <h1 className="font-display text-4xl mb-8">Messages</h1>

      <div className="space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            onClick={() => handleOpen(msg)}
            className={`border p-5 cursor-pointer ${msg.isRead ? 'border-hairline' : 'border-brass bg-brass/5'}`}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium">{msg.name} <span className="text-stone text-xs font-normal">— {msg.email}</span></p>
                {msg.subject && <p className="text-sm text-stone mt-0.5">{msg.subject}</p>}
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-stone">{formatDate(msg.createdAt)}</span>
                <button onClick={(e) => { e.stopPropagation(); handleDelete(msg.id); }} className="text-stone hover:text-red-700">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
            <p className="text-sm text-stone mt-3 leading-relaxed">{msg.message}</p>
          </div>
        ))}
        {messages.length === 0 && <p className="text-stone text-sm">No messages yet.</p>}
      </div>
    </div>
  );
};

export default AdminMessages;
