import { useEffect, useRef, useState } from "react";

// Fungsi untuk mengacak paragraf
function acakParagraf() {
  const listparagraf = [
    `Apa sih pengertian administrasi perkantoran? Administrasi perkantoran merupakan serangkaian aktivitas rutin dalam sebuah organisasi yang berhubungan dengan pengelolaan data dan informasi guna mencapai tujuan organisasi tersebut dengan sistematik.`,
    `Jika dilihat secara etimologi, kata “Administrasi” berasal dari bahasa Latin, yaitu “Ad” yang berarti intensif dan “ministrare” atau yang jika diartikan dalam bahasa Indonesia mempunyai arti membantu, melayani, atau memenuhi. Perlu kita ketahui bersama, pengertian administrasi perkantoran dibagi menjadi dua, yaitu pengertian administrasi perkantoran secara luas dan secara sempit.`,
    `Dalam arti luas, administrasi perkantoran adalah aktivitas perencanaan, mengorganisir, mengarahkan, menyelenggarakan, dan mengawasi pekerjaan yang berhubungan dengan ruang lingkup kantor serta tata usaha yang tertib dan baik.`,
    `Secara umum, administrasi perkantoran merupakan kegiatan perencanaan keuangan, pencatatan, personalia, dan distribusi barang/logistik dalam sebuah organisasi. Petugasnya disebut administrator atau manajer kantor.`,
    `Menurut Quible, tata ruang kerja adalah penggunaan secara efektif serta memberi kepuasan pada pegawai terhadap pekerjaan dan kesan positif terhadap ruang kerja.`,
  ];

  const randomIndex = Math.floor(Math.random() * listparagraf.length);
  return listparagraf[randomIndex];
}

export default function TypingTest() {
  const [textAsli, setTextAsli] = useState(acakParagraf());
  const [input, setInput] = useState("");
  const [durasi, setDurasi] = useState(30);
  const [timer, setTimer] = useState(30);
  const [started, setStarted, setIsStarted] = useState(false);
  const [keystrokes, setKeystrokes] = useState(0);
  const [result, setResult] = useState(null);
  const intervalRef = useRef(null);
  const typingbox = useRef(null);

  useEffect(() => {
    if (started && timer > 0) {
      intervalRef.current = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0 && started) {
      clearInterval(intervalRef.current);
      selesaiTest();
    }

    return () => clearInterval(intervalRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, timer]);

  function mulaiTest() {
    setTimeout(() => {
      typingbox.current?.focus(); // Memberi fokus ke textarea
    }, 0);
    const newText = acakParagraf();
    setTextAsli(newText);
    setInput("");
    setTimer(durasi);
    setStarted(true);
    setKeystrokes(0);
    setResult(null);
    setIsStarted(true);
  }

  function handleInput(e) {
    if (!started) return;
    setInput(e.target.value);
    setKeystrokes((prev) => prev + 1);
  }

  function hitungKarakterBenar() {
    let benar = 0;
    for (let i = 0; i < input.length; i++) {
      if (input[i] === textAsli[i]) benar++;
    }
    return benar;
  }

  function selesaiTest() {
    const karakterBenar = hitungKarakterBenar();
    const waktuMenit = (durasi - timer) / 60;
    const wpm = Math.round(karakterBenar / 5 / waktuMenit);
    const kpm = Math.round(keystrokes / waktuMenit);
    const akurasi = Math.round((karakterBenar / keystrokes) * 100);

    setResult({
      karakterBenar,
      keystrokes,
      wpm,
      kpm,
      akurasi: isNaN(akurasi) ? 0 : akurasi,
    });

    setStarted(false);
  }

  function highlightText() {
    const chars = textAsli.split("").map((char, index) => {
      let style = {};
      if (index < input.length) {
        style.color = input[index] === char ? "green" : "red";
      }
      return (
        <span key={index} style={style}>
          {char}
        </span>
      );
    });

    return chars;
  }

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "auto",
        padding: "1rem",
      }}
    >
      <div>
        <div className="container">
          <div className="row">
            <div className="col-md-4">
              <label>
                <strong>Pilih Durasi:</strong>
              </label>
            </div>
            <div className="col-md-8">
              <select
                value={durasi}
                onChange={(e) => setDurasi(parseInt(e.target.value))}
                disabled={started}
                style={{ marginLeft: "0.5rem" }}
                class="dropdown-menu"
                aria-labelledby="navbarScrollingDropdown"
                className="form-select"
                aria-label="Default select example"
              >
                <option value={30}>30 Detik</option>
                <option value={120}>2 Menit</option>
                <option value={300}>5 Menit</option>
                <option value={600}>10 Menit</option>
              </select>
            </div>
            <div className="col">
              <p>
                <strong>Timer:</strong> {timer} detik
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        // kotak dialog paragraf
        style={{
          border: "1px solid #ccc",
          padding: "1rem",
          boxShadow: "5px 5px 50px black",
          borderRadius: "5px",
          minHeight: "90px",
          marginBottom: "10px",
          fontSize: "1.1rem",
        }}
      >
        {highlightText()}
      </div>
      {/* //keyboard */}
      <textarea
        value={input}
        spellCheck="false"
        ref={typingbox}
        onChange={handleInput}
        disabled={!started || timer === 0}
        placeholder="Ketik di sini..."
        style={{
          marginTop: "14px",
          width: "100%",
          height: "100px",
          fontSize: "1rem",
        }}
      ></textarea>

      <br />
      {/* tombol */}
      <div className="button">
        <div className="container">
          <div className="row">
            <div className="col">
              <button
                onClick={mulaiTest}
                disabled={started}
                className="btn btn-primary m-2"
              >
                Mulai Test
              </button>
              <button onClick={mulaiTest} className="btn btn-primary m-2">
                Mulai ulang
              </button>
            </div>
          </div>
        </div>
      </div>

      {result && (
        <div className="statistik">
          <div className="container">
            <div className="row">
              <div className="col">
                <h1>{result.wpm} WPM</h1>
              </div>
              <div className="col">
                <h1>{result.kpm} KPM</h1>
              </div>
              <div className="col">
                <h1>accuracy : {result.akurasi}%</h1>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
