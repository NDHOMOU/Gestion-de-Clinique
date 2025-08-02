import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../components/layout/DashboardLayout';
import { apiService, ChatMessage, Utilisateur } from '../services/api';

const Chat = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [users, setUsers] = useState<Utilisateur[]>([]);
  const [selectedUser, setSelectedUser] = useState<Utilisateur | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadData = async () => {
    try {
      const [messagesData, medecinsData, secretairesData] = await Promise.all([
        apiService.getChatMessages(),
        apiService.getMedecins(),
        apiService.getSecretaires(),
      ]);
      
      setMessages(messagesData);
      
      // Combiner médecins et secrétaires, exclure l'utilisateur actuel
      const allUsers = [...medecinsData, ...secretairesData].filter(u => u.id !== user?.id);
      setUsers(allUsers);
      
      if (allUsers.length > 0 && !selectedUser) {
        setSelectedUser(allUsers[0]);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedUser) return;

    try {
      const messageData = {
        content: newMessage,
        receiverId: selectedUser.id!,
      };

      const sentMessage = await apiService.sendChatMessage(messageData);
      
      // Ajouter le message à la liste locale
      const messageWithUsers: ChatMessage = {
        ...sentMessage,
        sender: user!,
        receiver: selectedUser,
      };
      
      setMessages([...messages, messageWithUsers]);
      setNewMessage('');
    } catch (error) {
      console.error('Erreur lors de l\'envoi du message:', error);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getFilteredMessages = () => {
    if (!selectedUser) return [];
    
    return messages.filter(message => 
      (message.sender?.id === user?.id && message.receiver?.id === selectedUser.id) ||
      (message.sender?.id === selectedUser.id && message.receiver?.id === user?.id)
    ).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
  };

  const getMessageStatusIcon = (status: ChatMessage['chatStatus']) => {
    switch (status) {
      case 'SENT':
        return (
          <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        );
      case 'DELIVERED':
        return (
          <svg className="h-4 w-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        );
      case 'READ':
        return (
          <svg className="h-4 w-4 text-green-400" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
          </svg>
        );
      default:
        return null;
    }
  };

  const getUserInitials = (utilisateur: Utilisateur) => {
    return `${utilisateur.prenom.charAt(0)}${utilisateur.nom.charAt(0)}`;
  };

  const getUserRole = (role: string) => {
    switch (role) {
      case 'MEDECIN': return 'Médecin';
      case 'SECRETAIRE': return 'Secrétaire';
      case 'ADMIN': return 'Administrateur';
      default: return role;
    }
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="h-full flex">
        {/* Users List */}
        <div className="w-1/3 bg-white rounded-lg shadow mr-4">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Messagerie</h2>
            <p className="text-sm text-gray-600">Personnel de la clinique</p>
          </div>
          
          <div className="overflow-y-auto h-96">
            {users.map((utilisateur) => (
              <div
                key={utilisateur.id}
                onClick={() => setSelectedUser(utilisateur)}
                className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                  selectedUser?.id === utilisateur.id ? 'bg-blue-50 border-blue-200' : ''
                }`}
              >
                <div className="flex items-center">
                  <div className="h-10 w-10 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-white">
                      {getUserInitials(utilisateur)}
                    </span>
                  </div>
                  <div className="ml-3 flex-1">
                    <div className="text-sm font-medium text-gray-900">
                      {utilisateur.prenom} {utilisateur.nom}
                    </div>
                    <div className="text-xs text-gray-500">
                      {getUserRole(utilisateur.role)}
                      {utilisateur.role === 'MEDECIN' && (utilisateur as any).specialite && (
                        <span> - {(utilisateur as any).specialite}</span>
                      )}
                    </div>
                  </div>
                  {/* Indicateur de messages non lus */}
                  <div className="h-2 w-2 bg-green-400 rounded-full"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 bg-white rounded-lg shadow flex flex-col">
          {selectedUser ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center">
                  <div className="h-10 w-10 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-white">
                      {getUserInitials(selectedUser)}
                    </span>
                  </div>
                  <div className="ml-3">
                    <div className="text-lg font-medium text-gray-900">
                      {selectedUser.prenom} {selectedUser.nom}
                    </div>
                    <div className="text-sm text-gray-500">
                      {getUserRole(selectedUser.role)}
                      {selectedUser.role === 'MEDECIN' && (selectedUser as any).specialite && (
                        <span> - {(selectedUser as any).specialite}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {getFilteredMessages().map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender?.id === user?.id ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.sender?.id === user?.id
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-200 text-gray-900'
                      }`}
                    >
                      <div className="text-sm">{message.content}</div>
                      <div className={`flex items-center justify-between mt-1 ${
                        message.sender?.id === user?.id ? 'text-blue-100' : 'text-gray-500'
                      }`}>
                        <span className="text-xs">
                          {new Date(message.timestamp).toLocaleTimeString('fr-FR', {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                        {message.sender?.id === user?.id && (
                          <div className="ml-2">
                            {getMessageStatusIcon(message.chatStatus)}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-gray-200">
                <div className="flex space-x-2">
                  <textarea
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Tapez votre message..."
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    rows={2}
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                    className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <h3 className="mt-2 text-sm font-medium text-gray-900">Aucune conversation sélectionnée</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Choisissez un contact pour commencer une conversation.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Chat;