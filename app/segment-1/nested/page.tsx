import { Suspense } from 'react';
import './styles.css';
// import { Client } from './client';
// import styles from './styles.module.css';

export default function Page() {
  return (
    <div>
      {/* <div className={styles.container}></div> */}

      {/* <Client /> */}
      {/* <link href="/fake.css" rel="stylesheet" precedence="abc" /> */}

      <Suspense fallback="Inner">
        <Slow />
      </Suspense>
    </div>
  );
}

async function Slow() {
  await new Promise((resolve) => setTimeout(resolve, 1_000));

  return <p>Slow Component</p>;
}
