import React, { useState, useEffect } from 'react';
import Item from './components/Item';
import List from './components/List';
import Search from './components/Search';





function App() {
  const [searchTerm, setSearchTerm] = useState(localStorage.getItem('searchTerm') || '');

  const handleChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const [stories, setStories] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setISError] = useState(false);


  useEffect(() => {
    localStorage.setItem('searchTerm', searchTerm);
  }, [searchTerm]
  );

  useEffect(() => {
    setIsLoading(true);
    setISError(false);
    ;


    fetch(`https://hn.algolia.com/api/v1/search?query=${searchTerm}`)
      .then(Response => Response.json())
      .then(result => {
        setStories(result.hits);
        setIsLoading(false);
      })

      .catch(() => {
        setISError(true);
        setIsLoading(false);
      });

  }, [searchTerm]);

  const filtredList = stories.filter(function (item) {
    const title = (item && (item.title || item.story_title) || '').toLowerCase();
    return title.includes(searchTerm.toLowerCase());
  });




  //logica de filtro
//  const filtredList = stories.filter(
//     function (item) { return item.title.toLowerCase().includes(searchTerm.toLowerCase()); }
//   );



  return (

    <div>
      <h1>Minhas Histórias hacker</h1>

      <Search onSearch={handleChange} searchTerm={searchTerm} />
      <hr />
      {isError && <p>Algo deu errado ao carregar histórias.</p>}

      {isLoading ? (<p>Carregando histórias . . .</p>)
        :
        (<List list={filtredList} />
        )}


    </div >
  );

}

export default App;