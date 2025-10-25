import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { LogOut, Plus, Video, Users, Sun, Moon, Calendar, Clock, History } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useThemeStore } from '../store/themeStore';
import './Home.css';

export default function Home() {
  const [roomId, setRoomId] = useState('');
  const [password, setPassword] = useState('');
  const [showSchedule, setShowSchedule] = useState(false);
  const [scheduledMeeting, setScheduledMeeting] = useState({
    title: '',
    date: '',
    time: '',
    duration: '30'
  });
  const { user, logout } = useAuthStore();
  const { theme, toggleTheme } = useThemeStore();
  const navigate = useNavigate();

  // Mock recent rooms (in production, fetch from backend)
  const recentRooms = [
    { id: 'room-123', name: 'Study Session', lastJoined: '2 hours ago', participants: 5 },
    { id: 'room-456', name: 'Team Meeting', lastJoined: 'Yesterday', participants: 8 },
    { id: 'room-789', name: 'Fun Hangout', lastJoined: '2 days ago', participants: 3 }
  ];

  // Mock scheduled meetings
  const upcomingMeetings = [
    { id: '1', title: 'Project Review', date: '2024-01-15', time: '14:00', duration: '60' },
    { id: '2', title: 'Study Group', date: '2024-01-16', time: '10:00', duration: '90' }
  ];

  const handleJoinRoom = () => {
    if (roomId.trim()) {
      navigate(`/room/${roomId}`);
    }
  };

  const handleScheduleMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, save to backend
    console.log('Scheduled meeting:', scheduledMeeting);
    alert(`Meeting "${scheduledMeeting.title}" scheduled for ${scheduledMeeting.date} at ${scheduledMeeting.time}`);
    setShowSchedule(false);
    setScheduledMeeting({ title: '', date: '', time: '', duration: '30' });
  };

  const joinRecentRoom = (roomId: string) => {
    navigate(`/room/${roomId}`);
  };

  return (
    <div className="home-container">
      <nav className="home-navbar">
        <div className="home-logo">
          <div className="logo-icon">
            <Video size={18} color="white" />
          </div>
          Gatherly
        </div>
        <div className="header-actions">
          <div className="user-info">
            <div className="user-avatar">
              {user?.displayName?.slice(0, 2).toUpperCase()}
            </div>
            <span className="user-name">{user?.displayName}</span>
          </div>
          <button onClick={toggleTheme} className="theme-btn" title="Toggle theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={logout} className="logout-btn">
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </nav>

      <div className="home-content">
        <div className="home-welcome">
          <h1 className="home-title">Welcome back, {user?.displayName}!</h1>
          <p className="home-subtitle">
            Create or join rooms to collaborate, study, or have fun with others in real-time.
          </p>
        </div>

        <div className="home-grid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="home-card"
          >
            <div className="card-header">
              <Users className="card-icon" size={24} />
              <h2 className="card-title">Join Room</h2>
            </div>
            <p className="card-subtitle">Enter a room ID to join an existing session</p>
            <div className="join-room-form">
              <input
                type="text"
                placeholder="Enter room ID"
                value={roomId}
                onChange={(e) => setRoomId(e.target.value)}
                className="room-input"
              />
              <input
                type="password"
                placeholder="Password (if required)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="room-input"
              />
              <button onClick={handleJoinRoom} className="join-btn">
                <Video size={18} />
                Join Room
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="home-card"
          >
            <div className="card-header">
              <Plus className="card-icon" size={24} />
              <h2 className="card-title">Create Room</h2>
            </div>
            <p className="card-subtitle">Start a new collaboration session</p>
            <button onClick={() => navigate('/create-room')} className="create-btn">
              <Plus size={18} />
              Create New Room
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="home-card"
          >
            <div className="card-header">
              <Calendar className="card-icon" size={24} />
              <h2 className="card-title">Schedule Meeting</h2>
            </div>
            <p className="card-subtitle">Plan a meeting for later</p>
            <button onClick={() => setShowSchedule(true)} className="schedule-btn">
              <Calendar size={18} />
              Schedule New Meeting
            </button>
          </motion.div>
        </div>

        {/* Recent Rooms Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="recent-section"
        >
          <div className="section-header">
            <Clock size={20} />
            <h3>Recent Rooms</h3>
          </div>
          <div className="recent-rooms-grid">
            {recentRooms.map((room) => (
              <div key={room.id} className="recent-room-card" onClick={() => joinRecentRoom(room.id)}>
                <div className="recent-room-info">
                  <div className="recent-room-name">{room.name}</div>
                  <div className="recent-room-meta">
                    <span>{room.lastJoined}</span>
                    <span>•</span>
                    <span>{room.participants} participants</span>
                  </div>
                </div>
                <button className="rejoin-btn">
                  <Video size={16} />
                  Rejoin
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Upcoming Meetings Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="upcoming-section"
        >
          <div className="section-header">
            <History size={20} />
            <h3>Upcoming Meetings</h3>
          </div>
          <div className="upcoming-meetings-list">
            {upcomingMeetings.map((meeting) => (
              <div key={meeting.id} className="meeting-card">
                <div className="meeting-icon">
                  <Calendar size={20} />
                </div>
                <div className="meeting-info">
                  <div className="meeting-title">{meeting.title}</div>
                  <div className="meeting-time">
                    {new Date(meeting.date).toLocaleDateString()} at {meeting.time} • {meeting.duration} min
                  </div>
                </div>
                <button className="join-meeting-btn">Join</button>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Schedule Meeting Modal */}
        {showSchedule && (
          <div className="modal-overlay" onClick={() => setShowSchedule(false)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <h2>Schedule Meeting</h2>
                <button onClick={() => setShowSchedule(false)} className="modal-close">×</button>
              </div>
              <form onSubmit={handleScheduleMeeting} className="schedule-form">
                <div className="form-group">
                  <label>Meeting Title</label>
                  <input
                    type="text"
                    value={scheduledMeeting.title}
                    onChange={(e) => setScheduledMeeting({ ...scheduledMeeting, title: e.target.value })}
                    placeholder="e.g., Team Standup"
                    required
                    className="schedule-input"
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Date</label>
                    <input
                      type="date"
                      value={scheduledMeeting.date}
                      onChange={(e) => setScheduledMeeting({ ...scheduledMeeting, date: e.target.value })}
                      required
                      className="schedule-input"
                    />
                  </div>
                  <div className="form-group">
                    <label>Time</label>
                    <input
                      type="time"
                      value={scheduledMeeting.time}
                      onChange={(e) => setScheduledMeeting({ ...scheduledMeeting, time: e.target.value })}
                      required
                      className="schedule-input"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Duration (minutes)</label>
                  <select
                    value={scheduledMeeting.duration}
                    onChange={(e) => setScheduledMeeting({ ...scheduledMeeting, duration: e.target.value })}
                    className="schedule-input"
                  >
                    <option value="15">15 minutes</option>
                    <option value="30">30 minutes</option>
                    <option value="45">45 minutes</option>
                    <option value="60">1 hour</option>
                    <option value="90">1.5 hours</option>
                    <option value="120">2 hours</option>
                  </select>
                </div>
                <div className="modal-actions">
                  <button type="button" onClick={() => setShowSchedule(false)} className="cancel-btn">
                    Cancel
                  </button>
                  <button type="submit" className="submit-btn">
                    <Calendar size={18} />
                    Schedule Meeting
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
