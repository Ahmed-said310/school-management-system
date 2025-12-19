import students from "./studentlist";
import { useState } from "react";
import Nafigation from "./navigation";
export default function SearchUser() {
  const [search, setSearch] = useState('');
  const filteredUsers = students.filter(user => 
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
    <Nafigation />
    <div className="search-container">
      <div className="search-box">
        <input 
          type="text" 
          placeholder="Search user by name..." 
          value={search} 
          onChange={(e) => setSearch(e.target.value)} 
        />
      </div>

      <div className="results-list">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user, index) => (
            <div key={index} className="user-item">
              <div className="user-info">
                <h4>{user.name}</h4>
                <span className={`badge ${user.role}`}>role: {user.role}</span>
              </div>
            </div>
          ))
        ) : (
          <p className="no-result">username not found...</p>
        )}
      </div>
    </div>
    </>
  );
}