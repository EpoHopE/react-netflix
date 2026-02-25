import { useNavigate } from 'react-router-dom';
import styles from './Profile.module.css';

function Profile() {
  const navigate = useNavigate();

  return (
    <div className={styles.wrapper}>
      <main className={styles.main}>
        <section style={{ marginTop: '20px' }}>
          <h2>React Hooks 실습</h2>
          <div className={styles.hooksButtonGroup}>
            <button onClick={() => navigate('/state')}>useState 실습</button>
          </div>
        </section>
        <div className={styles.infoButtonGroup}>
          <button onClick={() => navigate('/about')}>자기소개</button>
          <button onClick={() => navigate('/feature')}>관심사</button>
          <button onClick={() => navigate('/contact')}>연락처</button>
        </div>
      </main>
    </div>
  );
}

export default Profile;