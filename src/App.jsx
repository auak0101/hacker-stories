import * as React from 'react';
import Item from './components/Item';
import List from './components/List';
import Search from './components/Search';

const list = [
  {
    title: 'React',
    url: 'https://reactjs.org/',
    author: 'Jordan walke',
    num_comments: 3,
    points: 4,
    objectID: 0,

  },
  {
    title: 'Redux',
    url: 'https://redux.js.org/',
    author: 'Dan Abramov',
    num_comments: 2,
    points: 5,
    objectID: 1,
  },

]




function App() {



  return (
    
    <div>
      <h1>Minhas Histórias hacker</h1>

      <Search/>
      <hr />
      <List list={list}/>

    </div>
  );

}

export default App;