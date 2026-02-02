import styles from "./styles.module.css";

function MainContent() {
  return (
    <main className={styles.main}>
      <section>
        <h2>First paragraph</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br />
          Donec tempus sagittis enim vitae sollicitudin.
        </p>
      </section>

      <section>
        <h2>Second paragraph</h2>
        <p>
          Suspendisse sit amet dolor suscipit, tincidunt odio non. <br />
          Pellentesque et commodo tortor.
        </p>
      </section>
    </main>
  );
}

export default MainContent;
