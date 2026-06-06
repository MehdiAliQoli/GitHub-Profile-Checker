import React, { useEffect, useState } from "react";

function Profile_Checker() {
  const [profile, setProfile] = useState('');
  const[inputvalue , setInputvalue] = useState("")
  const [username, setUsername] = useState("MehdiAliQoli");
  useEffect(() => {
    fetch(`https://api.github.com/users/${username}`, {
  headers: {
    Authorization: `token ${import.meta.env.VITE_GITHUB_TOKEN}`
  }
  
})
.then((res)=>{
     if (res.status === 401) {
    // token expired, retry without the token
    return fetch(`https://api.github.com/users/${username}`);
  }
  return res;
})
   
      .then((res) => res.json())
      .then((data) => setProfile(data));
  }, [username]);

 function HandleIt(event){
    setInputvalue(event.target.value )
 }
 function updateUsername(){
    
         setUsername(inputvalue)
     setInputvalue("")
   
   

 }

  return (
    <>
      <main className="page-shell">
        <section className="profile-card">
          <div className="search-row">
            <input
              className="search-input"
              type="text"
              value={inputvalue}
              onChange={HandleIt}
              placeholder="Search GitHub username"
            />
            <button className="search-button" onClick={updateUsername}>Search</button>
          </div>

          <div className="profile-content">
            <img className="avatar" src={profile.avatar_url} alt={profile.login || "GitHub profile avatar"} />
            <div className="profile-info">
              <p className="profile-label">Profile</p>
              <h1 className="profile-name">{profile.name || username}</h1>
              <p className="profile-bio">{profile.bio || "No bio available."}</p>
              <div className="stats-row">
                <p><span>Followers</span>{profile.followers ?? "-"}</p>
                <p><span>Following</span>{profile.following ?? "-"}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

    </>
  );
}

export default Profile_Checker;
