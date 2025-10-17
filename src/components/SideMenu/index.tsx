import styles from "./index.module.css";

export default function SideMenu() {
    return (
        <aside class={styles["side-menu-wrapper"]}>
            <section class={styles["intro"]}>
                <div class={styles["avatar-wrapper"]}></div>
                <div class={styles["intro-text"]}>
                    <span>asd</span>
                </div>
            </section>
            <nav class={styles["side-menu-list"]}></nav>
            <section class={styles["toggle-theme-wrapper"]}></section>
            <section class={styles["foreign-links-wrapper"]}></section>
        </aside>
    )
}