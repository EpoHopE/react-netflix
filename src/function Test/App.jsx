import '../App.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import Header from './Header';
import Main from './Main';
import Footer from './Footer';

function App() {
    return (
        <div>
            <Header/>
            <Main/>
            <Footer/>
        </div>
    );
}

export default App;

 /*ReactDOM.createRoot(document.getElementById('root')).render(<App />)*/