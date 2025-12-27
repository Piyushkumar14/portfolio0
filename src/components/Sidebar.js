import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Sidebar = ({ items, title, type = "projects" }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <button 
        className="sidebar-toggle"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        {isCollapsed ? '→' : '←'}
      </button>
      
      <div className="sidebar-content">
        {!isCollapsed && (
          <>
            <div className="sidebar-header">
              <h3>{title}</h3>
              <span className="item-count">{items.length} items</span>
            </div>
            
            <nav className="sidebar-nav">
              {items.map((item) => (
                <Link 
                  key={item.id} 
                  to={item.path} 
                  className="sidebar-item"
                >
                  <span className="item-type">{item.type}</span>
                  <span className="item-title">{item.title}</span>
                  <span className="item-duration">{item.duration}</span>
                </Link>
              ))}
            </nav>
            
            <div className="sidebar-footer">
              <p>💡 Click on any item to view details</p>
            </div>
          </>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;