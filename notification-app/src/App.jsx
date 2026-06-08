import { useEffect, useState } from 'react';
import { sendLog, ACCESS_TOKEN } from './logger'; // Imports both function and active token automatically!

function App() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    // Fire baseline logging
    sendLog("info", "page", "Mounting dashboard view structure using unified config mapping");

    // Secure live database call execution
    fetch("http://4.224.186.213/evaluation-service/notifications", {
      method: "GET",
      headers: {
        "Authorization": "Bearer " + ACCESS_TOKEN,
        "Content-Type": "application/json"
      }
    })
      .then(res => {
        if (!res.ok) {
          throw new Error("Server communication authorization rejection: Status " + res.status);
        }
        return res.json();
      })
      .then(data => {
        const liveFeeds = data.notifications || [];
        setNotifications(liveFeeds);
        setLoading(false);
        sendLog("info", "api", "Successfully loaded raw backend notification entities");
      })
      .catch(err => {
        setLoading(false);
        setErrorMsg(err.message);
        sendLog("error", "api", "Core state fetch fault sequence detected: " + err.message);
      });
  }, []);

  const handleClearAll = () => {
    setNotifications([]);
    sendLog("debug", "component", "Local notification cache flush sequence triggered by user");
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>
        <h1 style={{ color: '#1976d2', margin: 0 }}>Notification Hub</h1>
        <span style={{ background: '#d32f2f', color: 'white', padding: '4px 10px', borderRadius: '12px', fontWeight: 'bold' }}>
          Active Records: {notifications.length}
        </span>
      </header>

      <div style={{ marginTop: '20px' }}>
        <button onClick={handleClearAll} disabled={notifications.length === 0} style={{ padding: '10px 15px', background: '#1976d2', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', opacity: notifications.length === 0 ? 0.5 : 1 }}>
          Clear All View
        </button>
      </div>

      <div style={{ marginTop: '30px' }}>
        {loading ? (
          <p style={{ textAlign: 'center', color: '#666' }}>Re-authorizing system security protocols and loading data...</p>
        ) : errorMsg ? (
          <div style={{ padding: '15px', background: '#ffebee', border: '1px solid #c62828', borderRadius: '6px' }}>
            <p style={{ textAlign: 'center', color: '#c62828', fontWeight: 'bold', margin: 0 }}>{errorMsg}</p>
            <p style={{ fontSize: '12px', color: '#666', textAlign: 'center', marginTop: '5px' }}>Token has been refreshed. Ensure logger.js contains the active token string from Postman.</p>
          </div>
        ) : notifications.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#666' }}>No active notifications found inside your account partition.</p>
        ) : (
          notifications.map((n, index) => (
            <div key={n.ID || index} style={{ background: '#fff', border: '1px solid #ddd', padding: '15px', borderRadius: '6px', marginBottom: '15px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <strong style={{ color: '#333', textTransform: 'uppercase', fontSize: '14px' }}>{n.Type}</strong>
                <span style={{ fontSize: '11px', color: '#999' }}>{n.Timestamp}</span>
              </div>
              <p style={{ margin: 0, color: '#555', fontSize: '15px' }}>{n.Message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;