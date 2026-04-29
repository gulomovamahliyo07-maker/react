import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

export function About() {
    return (
        <div>

            {/* HEADER */}
            <Header />

            {/* SECTION */}
            <section style={{ padding: "20px" }}>
                <h2>Men haqimda</h2>
                <p>
                    Men dasturlashni o‘rganayotgan oddiy talabalardan biriman.
                    React va C++ bilan ishlashni yaxshi ko‘raman.
                </p>

                <h3>Maqsadlarim</h3>
                <ul>
                    <li>Kuchli dasturchi bo‘lish</li>
                    <li>Yaxshi loyihalar qilish</li>
                    <li>IT sohada ishlash</li>
                </ul>
            </section>

            {/* FOOTER */}
            <Footer />

        </div>
    );
}
