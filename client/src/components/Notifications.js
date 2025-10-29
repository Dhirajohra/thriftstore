import React from 'react';

const Notifications = ({ notifications }) => {
  return (
    <div className="notifications-container" style={{ position: 'fixed', top: 10, right: 10, zIndex: 1000 }}>
      {notifications.map((notification, index) => (
        <div key={index} style={{ backgroundColor: '#333', color: '#fff', padding: '10px', marginBottom: '5px', borderRadius: '5px' }}>
          {notification}
        </div>
      ))}
    </div>
  );
};

export default Notifications;
