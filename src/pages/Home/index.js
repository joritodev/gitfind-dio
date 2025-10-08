import { useState } from "react";

import Header from "../../components/Header";
import background from "../../assets/background.png";
import ItemList from "../../components/ItemList";

import "./styles.css";

function App() {
  const [user, setUser] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const [repositories, setRepositories] = useState([]);


  const handleData = async () => {
    const userData = await fetch(`https://api.github.com/users/${user}`);
    const newUser = await userData.json();
    setRepositories([]);
    setCurrentUser(null);
    if (newUser.name) {
      const { avatar_url, name, bio, login } = newUser;
      setCurrentUser({ avatar_url, name, bio, login });

      const repositoriesData = await fetch(`https://api.github.com/users/${user}/repos`);
      const newRepositories = await repositoriesData.json();

      if (newRepositories.length > 0) {
        setRepositories(newRepositories);
      }
    }
  }
  return (
    <div className="App">
      <Header />
      <div className="conteudo">
        <img src={background} className="background" alt="background" />
        <div className="info">
          <div className="search-container">
            <input
              name="username"
              value={user}
              onChange={(event) => setUser(event.target.value)}
              placeholder="@username"
            />
            <button type="button" onClick={handleData}>Buscar</button>
          </div>
          {currentUser?.name ? (
            <>
              <div className="profile">
                <img src={currentUser.avatar_url} className="profile-img" alt="profile" />
                <div className="profile-info">
                  <h3 className="name">{currentUser.name}</h3>
                  <a href={`https://github.com/${currentUser.login}`} target="_blank" rel="noopener noreferrer"><span>@{currentUser.login}</span></a>
                  <p className="description">{currentUser.bio}</p>
                </div>  
              </div>
              <hr />
            </>
          ) : null}
          {repositories?.length > 0 ? (
            <div className="repositories">
              <h4 className="repositories-title">Respositórios</h4>
              {repositories.map((repository) => (
                <ItemList title={repository.name} description={repository.description} />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default App;
