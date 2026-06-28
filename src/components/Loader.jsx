/**
 * Loader.jsx
 * Animated loading spinner displayed while API data is being fetched.
 * Accepts an optional `text` prop to customize the loading message.
 */

import styles from "./Loader.module.css";

const Loader = ({ text = "Loading users..." }) => {
  return (
    <div className={styles.loaderWrapper} role="status" aria-label="Loading">
      <div className={styles.spinnerRing}>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
      <p className={styles.loaderText}>{text}</p>
    </div>
  );
};

export default Loader;
