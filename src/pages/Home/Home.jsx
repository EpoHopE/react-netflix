import React from 'react';
import styles from './Home.module.css'; // CSS Module 사용
import Gallery from '../Gallery';
import { Link } from 'react-router-dom';

function Home() {
  return <Link to="/Gallery" className={styles.title}>Hello React</Link>;
}

export default Home;