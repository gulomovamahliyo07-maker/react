import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

export function Home() {
    return (
        <div>

            {/* HEADER */}
            <Header />

            {/* SECTION */}
            <section style={{ padding: "20px" }}>
                <h2>Shahrim haqida</h2>
                <p>
                    Bu mening tug‘ilib o‘sgan shahrim. Bu yer juda chiroyli va odamlar mehmondo‘st.
                </p>

                <h3>Diqqatga sazovor joylar</h3>
                <ul>
                    <li>Markaziy bog‘</li>
                    <li>Tarixiy muzey</li>
                    <li>Yangi savdo markazi</li>
                </ul>
            </section>

            {/* FOOTER */}
            <Footer />

        </div>
    );
}
