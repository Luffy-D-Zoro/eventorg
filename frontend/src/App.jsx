import {Route,Routes} from 'react-router'
import Homepage from './pages/homepage'


const  App = () => {
  return <div>
    <Routes>
      <Route path='/' element={<Homepage/>}/>
    </Routes>
    </div>;
  
}

export default App;
